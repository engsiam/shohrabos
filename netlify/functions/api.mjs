// ShohrabOS dynamic API — single Netlify Function backed by Netlify Blobs.
// Storage is abstracted (get/set/delete of JSON values) so the whole handler
// is unit-testable locally with an in-memory store. If @netlify/blobs is not
// available at runtime (e.g. a zip deploy that did not bundle dependencies),
// we fall back to an in-memory Map: the site keeps working, data just does
// not persist across function instances. The frontend also has static
// fallbacks for every read, so the portfolio never breaks if this is down.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const DEFAULT_CONTENT = {
  availability: 'available', // available | busy
  availabilityMessage: 'Available for new projects — replies within a day.',
  announcement: '',
  prices: { website: 499, webapp: 999, shopify: 699, agent: 499, agentMonthly: 149 },
  featuredProject: 'WagScout',
  adminOnline: false,
}
const SEED_NOTES = [
  { id: 'seed-1', name: 'Shohrab', message: 'Welcome to my desktop! Every app here works — leave a note and say hello.', color: 'yellow', at: 1735689600000, seed: true },
  { id: 'seed-2', name: 'INFINISOFT', message: 'Websites from $499, AI booking agents, Shopify stores. Open the Services Store.', color: 'pink', at: 1735689600000, seed: true },
  { id: 'seed-3', name: 'Copilot', message: 'Ask me anything about Shohrab — I am a real AI now.', color: 'blue', at: 1735689600000, seed: true },
]
const PROFANITY = ['fuck', 'shit', 'bitch', 'asshole', 'porn', 'casino', 'viagra', 'crypto giveaway']
const RATE_LIMITS = { lead: 12, 'guestbook-add': 6, 'chat-send': 80, newsletter: 6, event: 400, heartbeat: 400, 'admin-login': 12, 'admin-setup': 6 }
const NOTE_COLORS = ['yellow', 'pink', 'blue', 'green', 'purple']

const sha256 = (s) => createHash('sha256').update(String(s)).digest('hex')
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max)
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
function spammy(text) {
  const t = text.toLowerCase()
  if (PROFANITY.some((w) => t.includes(w))) return true
  const links = (t.match(/https?:\/\/|www\./g) || []).length
  return links > 1
}
function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

export function memoryStore() {
  const map = new Map()
  return {
    async get(key) { return map.has(key) ? JSON.parse(map.get(key)) : null },
    async set(key, value) { map.set(key, JSON.stringify(value)) },
    async delete(key) { map.delete(key) },
    _map: map,
  }
}

async function blobsStore() {
  const { getStore } = await import('@netlify/blobs')
  const store = getStore('shohrabos')
  return {
    async get(key) { try { return await store.get(key, { type: 'json' }) } catch { return null } },
    async set(key, value) { await store.setJSON(key, value) },
    async delete(key) { await store.delete(key) },
  }
}

let cachedStore = null
async function defaultStore() {
  if (cachedStore) return cachedStore
  try { cachedStore = await blobsStore() } catch { cachedStore = memoryStore() }
  return cachedStore
}

export function createHandler(store) {
  const getContent = async () => ({ ...DEFAULT_CONTENT, ...((await store.get('content')) || {}), prices: { ...DEFAULT_CONTENT.prices, ...(((await store.get('content')) || {}).prices || {}) } })

  async function rateLimited(action, ipHash) {
    const limit = RATE_LIMITS[action]
    if (!limit) return false
    const hour = Math.floor(Date.now() / 3600000)
    const key = `rl:${action}:${ipHash}:${hour}`
    const count = ((await store.get(key)) || 0) + 1
    await store.set(key, count)
    return count > limit
  }

  async function adminSecret() {
    let secret = await store.get('admin-secret')
    if (!secret) { secret = randomBytes(32).toString('hex'); await store.set('admin-secret', secret) }
    return secret
  }
  async function issueToken() {
    const exp = Date.now() + 12 * 3600000
    const sig = createHmac('sha256', await adminSecret()).update(String(exp)).digest('hex')
    return `${exp}.${sig}`
  }
  async function validToken(token) {
    if (!token || typeof token !== 'string') return false
    const [exp, sig] = token.split('.')
    if (!exp || !sig || Number(exp) < Date.now()) return false
    const expected = createHmac('sha256', await adminSecret()).update(String(exp)).digest('hex')
    try { return timingSafeEqual(Buffer.from(sig), Buffer.from(expected)) } catch { return false }
  }

  return async function handler(req) {
    const url = new URL(req.url)
    let body = {}
    if (req.method === 'POST') {
      try { body = await req.json() } catch { return json(400, { error: 'bad json' }) }
    }
    const action = clean(body.action || url.searchParams.get('action'), 40)
    const ip = req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for') || 'local'
    const ipHash = sha256(ip).slice(0, 16)
    const country = clean(req.headers.get('x-nf-geo-country') || '', 4)
    if (body.botField) return json(200, { ok: true }) // honeypot: pretend success
    if (await rateLimited(action, ipHash)) return json(429, { error: 'Too many requests — please wait a little.' })

    try {
      switch (action) {
        case 'content':
          return json(200, { content: await getContent() })

        case 'guestbook': {
          const notes = (await store.get('guestbook')) || SEED_NOTES
          return json(200, { notes: notes.map(({ deleteHash, ...n }) => n) })
        }
        case 'guestbook-add': {
          const name = clean(body.name, 40)
          const message = clean(body.message, 220)
          if (!name || !message) return json(400, { error: 'Name and message are required.' })
          if (spammy(message) || spammy(name)) return json(400, { error: 'That note looks like spam — please rephrase.' })
          const deleteToken = randomBytes(12).toString('hex')
          const note = {
            id: `note-${Date.now()}-${randomBytes(3).toString('hex')}`,
            name, message,
            color: NOTE_COLORS.includes(body.color) ? body.color : 'yellow',
            at: Date.now(), deleteHash: sha256(deleteToken),
          }
          const notes = [note, ...(((await store.get('guestbook')) || SEED_NOTES))].slice(0, 200)
          await store.set('guestbook', notes)
          const { deleteHash, ...pub } = note
          return json(200, { ok: true, note: pub, deleteToken })
        }
        case 'guestbook-delete': {
          const notes = (await store.get('guestbook')) || SEED_NOTES
          const note = notes.find((n) => n.id === body.id)
          if (!note) return json(404, { error: 'Note not found.' })
          const own = note.deleteHash && body.deleteToken && sha256(body.deleteToken) === note.deleteHash
          if (!own && !(await validToken(body.token))) return json(403, { error: 'Not your note.' })
          await store.set('guestbook', notes.filter((n) => n.id !== body.id))
          return json(200, { ok: true })
        }

        case 'heartbeat': {
          const session = clean(body.session, 64)
          if (!session) return json(400, { error: 'session required' })
          const now = Date.now()
          const presence = (await store.get('presence')) || {}
          presence[session] = now
          for (const [k, v] of Object.entries(presence)) if (now - v > 60000) delete presence[k]
          await store.set('presence', presence)
          return json(200, { ok: true, count: Object.keys(presence).length })
        }

        case 'event': {
          const event = clean(body.event, 40)
          if (!event) return json(400, { error: 'event required' })
          const day = new Date().toISOString().slice(0, 10)
          const stats = (await store.get('analytics')) || { days: {} }
          const d = stats.days[day] || { total: 0, events: {}, apps: {}, modes: {}, countries: {} }
          d.total += 1
          d.events[event] = (d.events[event] || 0) + 1
          if (body.app) { const a = clean(body.app, 30); d.apps[a] = (d.apps[a] || 0) + 1 }
          if (body.mode) { const m = clean(body.mode, 20); d.modes[m] = (d.modes[m] || 0) + 1 }
          if (country) d.countries[country] = (d.countries[country] || 0) + 1
          stats.days[day] = d
          const cutoff = new Date(Date.now() - 60 * 86400000).toISOString().slice(0, 10)
          for (const k of Object.keys(stats.days)) if (k < cutoff) delete stats.days[k]
          await store.set('analytics', stats)
          return json(200, { ok: true })
        }

        case 'lead': {
          const kind = ['contact', 'booking', 'quote'].includes(body.kind) ? body.kind : 'contact'
          const lead = {
            id: `lead-${Date.now()}-${randomBytes(3).toString('hex')}`,
            kind,
            name: clean(body.name, 80),
            email: clean(body.email, 120),
            subject: clean(body.subject, 160),
            message: clean(body.message, 2000),
            meta: clean(body.meta, 500),
            at: Date.now(), read: false,
          }
          if (!lead.name || !isEmail(lead.email) || !lead.message) return json(400, { error: 'Name, a valid email and a message are required.' })
          if (spammy(lead.message)) return json(400, { error: 'That message looks like spam — please rephrase.' })
          const leads = [lead, ...(((await store.get('leads')) || []))].slice(0, 500)
          await store.set('leads', leads)
          return json(200, { ok: true, id: lead.id })
        }

        case 'newsletter': {
          const email = clean(body.email, 120).toLowerCase()
          if (!isEmail(email)) return json(400, { error: 'Please enter a valid email.' })
          const list = (await store.get('newsletter')) || []
          if (!list.some((s) => s.email === email)) {
            list.unshift({ email, at: Date.now() })
            await store.set('newsletter', list.slice(0, 2000))
          }
          return json(200, { ok: true })
        }

        case 'chat-send': {
          const session = clean(body.session, 64)
          const text = clean(body.text, 600)
          if (!session || !text) return json(400, { error: 'Message required.' })
          if (spammy(text)) return json(400, { error: 'That message looks like spam — please rephrase.' })
          const threads = (await store.get('chat')) || {}
          const thread = threads[session] || { session, name: clean(body.name, 60), email: clean(body.email, 120), messages: [], updated: 0 }
          if (body.name) thread.name = clean(body.name, 60)
          if (body.email && isEmail(clean(body.email, 120))) thread.email = clean(body.email, 120)
          thread.messages = [...thread.messages, { from: 'visitor', text, at: Date.now() }].slice(-100)
          thread.updated = Date.now()
          threads[session] = thread
          await store.set('chat', threads)
          const content = await getContent()
          return json(200, { ok: true, messages: thread.messages, adminOnline: !!content.adminOnline })
        }
        case 'chat-poll': {
          const session = clean(body.session || url.searchParams.get('session'), 64)
          const threads = (await store.get('chat')) || {}
          const thread = threads[session]
          const content = await getContent()
          return json(200, { ok: true, messages: thread ? thread.messages : [], adminOnline: !!content.adminOnline })
        }

        case 'admin-status':
          return json(200, { setup: !(await store.get('admin-pin')) })
        case 'admin-setup': {
          if (await store.get('admin-pin')) return json(409, { error: 'Admin PIN is already set. Log in instead.' })
          const pin = String(body.pin || '')
          if (pin.length < 4 || pin.length > 64) return json(400, { error: 'PIN must be 4–64 characters.' })
          const salt = randomBytes(16).toString('hex')
          await store.set('admin-pin', { salt, hash: sha256(salt + pin) })
          return json(200, { ok: true, token: await issueToken() })
        }
        case 'admin-login': {
          const record = await store.get('admin-pin')
          if (!record) return json(409, { error: 'No admin PIN yet — set one up first.' })
          const pin = String(body.pin || '')
          const hash = sha256(record.salt + pin)
          let ok = false
          try { ok = timingSafeEqual(Buffer.from(hash), Buffer.from(record.hash)) } catch { ok = false }
          if (!ok) return json(401, { error: 'Wrong PIN.' })
          return json(200, { ok: true, token: await issueToken() })
        }

        default:
          break
      }

      // ---- Admin-only actions ----
      if (action.startsWith('admin-')) {
        if (!(await validToken(body.token))) return json(401, { error: 'Admin login required.' })
        switch (action) {
          case 'admin-inbox': {
            const leads = (await store.get('leads')) || []
            return json(200, { leads })
          }
          case 'admin-lead-read': {
            const leads = ((await store.get('leads')) || []).map((l) => (l.id === body.id ? { ...l, read: true } : l))
            await store.set('leads', leads)
            return json(200, { ok: true })
          }
          case 'admin-lead-delete': {
            const leads = ((await store.get('leads')) || []).filter((l) => l.id !== body.id)
            await store.set('leads', leads)
            return json(200, { ok: true })
          }
          case 'admin-analytics': {
            const stats = (await store.get('analytics')) || { days: {} }
            const leads = (await store.get('leads')) || []
            const subs = (await store.get('newsletter')) || []
            return json(200, { days: stats.days, leads: leads.length, subscribers: subs.length })
          }
          case 'admin-newsletter':
            return json(200, { subscribers: (await store.get('newsletter')) || [] })
          case 'admin-content-set': {
            const current = await getContent()
            const next = { ...current }
            if (['available', 'busy'].includes(body.availability)) next.availability = body.availability
            if (body.availabilityMessage !== undefined) next.availabilityMessage = clean(body.availabilityMessage, 160)
            if (body.announcement !== undefined) next.announcement = clean(body.announcement, 200)
            if (body.featuredProject !== undefined) next.featuredProject = clean(body.featuredProject, 60)
            if (body.adminOnline !== undefined) next.adminOnline = !!body.adminOnline
            if (body.prices && typeof body.prices === 'object') {
              for (const k of Object.keys(DEFAULT_CONTENT.prices)) {
                const v = Number(body.prices[k])
                if (Number.isFinite(v) && v > 0 && v < 100000) next.prices[k] = Math.round(v)
              }
            }
            await store.set('content', next)
            return json(200, { ok: true, content: next })
          }
          case 'admin-chat-list': {
            const threads = (await store.get('chat')) || {}
            return json(200, { threads: Object.values(threads).sort((a, b) => b.updated - a.updated) })
          }
          case 'admin-chat-reply': {
            const threads = (await store.get('chat')) || {}
            const thread = threads[clean(body.session, 64)]
            if (!thread) return json(404, { error: 'Thread not found.' })
            const text = clean(body.text, 600)
            if (!text) return json(400, { error: 'Reply required.' })
            thread.messages = [...thread.messages, { from: 'shohrab', text, at: Date.now() }].slice(-100)
            thread.updated = Date.now()
            await store.set('chat', threads)
            return json(200, { ok: true, messages: thread.messages })
          }
          case 'admin-guestbook': {
            const notes = (await store.get('guestbook')) || SEED_NOTES
            return json(200, { notes: notes.map(({ deleteHash, ...n }) => n) })
          }
          default:
            return json(404, { error: 'Unknown admin action.' })
        }
      }

      return json(404, { error: 'Unknown action.' })
    } catch (err) {
      return json(500, { error: 'Server error — please try again.' })
    }
  }
}

export default async (req) => createHandler(await defaultStore())(req)
