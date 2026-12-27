// ShohrabOS v1.5 dynamic layer — talks to /.netlify/functions/api (Netlify
// Functions + Blobs) and Netlify Forms. Every read has a static fallback so
// the portfolio never breaks if the API is unavailable.
import { useEffect, useRef, useState } from 'react'
import {
  Send, Calendar, Clock, Check, X, Trash2, Download, MessageSquare, Shield,
  BarChart3, Inbox, Users, Megaphone, Sparkles, Mail, RefreshCw,
} from 'lucide-react'

export const FALLBACK_CONTENT = {
  availability: 'available',
  availabilityMessage: 'Available for new projects — replies within a day.',
  announcement: '',
  prices: { website: 499, webapp: 999, shopify: 699, agent: 499, agentMonthly: 149 },
  featuredProject: 'WagScout',
  adminOnline: false,
}

export function sessionId() {
  try {
    let id = localStorage.getItem('shohrabos-session')
    if (!id) { id = `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`; localStorage.setItem('shohrabos-session', id) }
    return id
  } catch { return 's-anon' }
}

export async function api(action, data = {}) {
  const res = await fetch('/.netlify/functions/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, ...data }),
  })
  const out = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(out.error || `API ${res.status}`)
  return out
}

// Fire-and-forget remote analytics (local analytics in App.jsx stays too).
export function trackRemote(event, data = {}) {
  try {
    fetch('/.netlify/functions/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'event', event, ...data }),
      keepalive: true,
    }).catch(() => {})
  } catch { /* ignore */ }
}

// Real email via Netlify Forms + a copy in the admin inbox via the API.
export async function submitLead(kind, fields) {
  let formOk = false
  let apiOk = false
  try {
    const body = new URLSearchParams({
      'form-name': 'contact',
      kind,
      name: fields.name || '',
      email: fields.email || '',
      subject: fields.subject || '',
      message: fields.message || '',
      meta: fields.meta || '',
      'bot-field': '',
    })
    const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
    formOk = res.ok
  } catch { /* forms unavailable in local preview */ }
  try {
    await api('lead', { kind, ...fields })
    apiOk = true
  } catch { /* api unavailable */ }
  return { formOk, apiOk, ok: formOk || apiOk }
}

let contentCache = null
let contentPromise = null
export function fetchContent(force = false) {
  if (contentCache && !force) return Promise.resolve(contentCache)
  if (!contentPromise || force) {
    contentPromise = api('content')
      .then((out) => { contentCache = { ...FALLBACK_CONTENT, ...out.content, prices: { ...FALLBACK_CONTENT.prices, ...(out.content?.prices || {}) } }; return contentCache })
      .catch(() => { contentCache = FALLBACK_CONTENT; return contentCache })
  }
  return contentPromise
}
export function useContent() {
  const [content, setContent] = useState(contentCache || FALLBACK_CONTENT)
  useEffect(() => {
    let alive = true
    fetchContent().then((c) => { if (alive) setContent(c) })
    const onRefresh = () => fetchContent(true).then((c) => { if (alive) setContent(c) })
    window.addEventListener('shohrabos-content-refresh', onRefresh)
    return () => { alive = false; window.removeEventListener('shohrabos-content-refresh', onRefresh) }
  }, [])
  return content
}

const fieldCls = (dark) => `w-full rounded-md px-3.5 py-2.5 text-[14px] outline-none ring-1 transition focus:ring-2 focus:ring-[var(--accent)] ${dark ? 'bg-white/8 ring-white/15 placeholder:text-zinc-500' : 'bg-white ring-black/12 placeholder:text-zinc-400'}`
const cardCls = (dark) => `rounded-2xl p-5 ring-1 ${dark ? 'bg-white/[.05] ring-white/10' : 'bg-white ring-black/[.06] shadow-sm'}`

export function AvailabilityBadge({ dark, className = '' }) {
  const content = useContent()
  const available = content.availability === 'available'
  return (
    <span data-testid="availability-badge" className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-semibold ring-1 ${available ? 'bg-emerald-500/15 text-emerald-600 ring-emerald-500/30 dark:text-emerald-300' : 'bg-amber-500/15 text-amber-700 ring-amber-500/30'} ${className}`}>
      <span className={`h-2 w-2 rounded-full ${available ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
      {content.availabilityMessage}
    </span>
  )
}

export function AnnouncementBanner({ dark, topClass = 'top-3' }) {
  const content = useContent()
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('shohrabos-ann-dismissed') === content.announcement)
  if (!content.announcement || dismissed) return null
  return (
    <div data-testid="announcement-banner" className={`pointer-events-auto absolute left-1/2 ${topClass} z-[230] flex max-w-[min(640px,92vw)] -translate-x-1/2 items-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 py-2 pl-4 pr-2 text-[13px] font-semibold text-white shadow-2xl`}>
      <Megaphone size={15} className="shrink-0" />
      <span className="truncate">{content.announcement}</span>
      <button aria-label="Dismiss announcement" onClick={() => { setDismissed(true); sessionStorage.setItem('shohrabos-ann-dismissed', content.announcement) }} className="grid h-6 w-6 shrink-0 place-items-center rounded-full hover:bg-white/20"><X size={13} /></button>
    </div>
  )
}

export function PresencePill({ className = '' }) {
  const [count, setCount] = useState(null)
  useEffect(() => {
    let alive = true
    const beat = () => api('heartbeat', { session: sessionId() }).then((out) => { if (alive) setCount(out.count) }).catch(() => { if (alive) setCount(null) })
    beat()
    const t = setInterval(beat, 20000)
    return () => { alive = false; clearInterval(t) }
  }, [])
  if (!count) return null
  return (
    <span data-testid="presence-pill" title="People exploring ShohrabOS right now" className={`inline-flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 text-[11.5px] font-medium text-white ring-1 ring-white/25 backdrop-blur ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
      {count} exploring now
    </span>
  )
}

export function ContactForm({ dark, toast, subject: initialSubject = 'New project enquiry' }) {
  const [form, setForm] = useState({ name: '', email: '', subject: initialSubject, message: '' })
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true); setStatus('Sending…')
    const out = await submitLead('contact', form)
    setBusy(false)
    if (out.ok) {
      setStatus('Message sent to Shohrab — he replies personally, usually within a day.')
      toast && toast('Message sent to Shohrab')
      setForm({ name: '', email: '', subject: initialSubject, message: '' })
    } else {
      setStatus('Could not send right now — please use the email link below.')
    }
  }
  return (
    <form onSubmit={send} data-testid="contact-form" className="space-y-3">
      <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
        <input required aria-label="Your name" className={fieldCls(dark)} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required aria-label="Your email" type="email" className={fieldCls(dark)} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <input aria-label="Subject" className={fieldCls(dark)} placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      <textarea required aria-label="Message" className={`${fieldCls(dark)} min-h-[130px] resize-y`} placeholder="What are you building? What outcome do you want — more sales, saved time, fewer missed customers?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className="flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow transition hover:brightness-90 disabled:opacity-50">
          <Send size={15} /> {busy ? 'Sending…' : 'Send message'}
        </button>
        {status && <span data-testid="contact-status" className="text-[12.5px] font-medium text-[var(--accent)]">{status}</span>}
      </div>
    </form>
  )
}

const SLOTS = ['10:00 AM', '12:00 PM', '3:00 PM', '5:00 PM', '8:00 PM', '9:30 PM']
function nextDays() {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', weekday: 'short', month: 'short', day: 'numeric' })
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() + (i + 1) * 86400000)
    return { label: fmt.format(d), value: d.toISOString().slice(0, 10) }
  })
}

export function BookingPanel({ dark, toast }) {
  const days = nextDays()
  const [day, setDay] = useState(days[0].label)
  const [slot, setSlot] = useState(SLOTS[4])
  const [form, setForm] = useState({ name: '', email: '', topic: 'New project discovery call' })
  const [done, setDone] = useState(null)
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    const summary = `Call request: ${day} at ${slot} (Dhaka time, GMT+6) — ${form.topic}`
    const out = await submitLead('booking', { name: form.name, email: form.email, subject: `Book a call — ${day} ${slot} Dhaka`, message: summary, meta: `${day}|${slot}` })
    setBusy(false)
    if (out.ok) { setDone(summary); toast && toast('Call requested — Shohrab will confirm by email') }
    else setDone('Could not send the request right now — please email siam.softwareengineer@gmail.com instead.')
  }
  if (done) {
    return (
      <div data-testid="booking-done" className={`${cardCls(dark)} text-center`}>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-500"><Check size={28} /></span>
        <h3 className="mt-3 text-[18px] font-semibold">Request received</h3>
        <p className="mx-auto mt-1 max-w-md text-[13.5px] opacity-75">{done}. Shohrab confirms by email — this is a request, not an automatic calendar booking.</p>
        <button onClick={() => setDone(null)} className="mt-4 rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white hover:brightness-90">Book another time</button>
      </div>
    )
  }
  return (
    <form onSubmit={submit} data-testid="booking-form" className={cardCls(dark)}>
      <h3 className="flex items-center gap-2 text-[17px] font-semibold"><Calendar size={18} className="text-[var(--accent)]" /> Book a call with Shohrab</h3>
      <p className="mt-1 text-[12.5px] opacity-65">Pick a day and time (Dhaka, GMT+6). Shohrab confirms by email.</p>
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Choose a day">
        {days.map((d) => (
          <button key={d.value} type="button" aria-pressed={day === d.label} onClick={() => setDay(d.label)}
            className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 transition ${day === d.label ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-zinc-50 ring-black/10 hover:bg-zinc-100'}`}>{d.label}</button>
        ))}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Choose a time">
        {SLOTS.map((s) => (
          <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 transition ${slot === s ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-zinc-50 ring-black/10 hover:bg-zinc-100'}`}><Clock size={12} /> {s}</button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
        <input required aria-label="Booking name" className={fieldCls(dark)} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required aria-label="Booking email" type="email" className={fieldCls(dark)} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <input aria-label="Call topic" className={`${fieldCls(dark)} mt-3`} placeholder="What shall we discuss?" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
      <button type="submit" disabled={busy} className="mt-4 flex items-center gap-2 rounded-md bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow transition hover:brightness-110 disabled:opacity-50">
        <Calendar size={15} /> {busy ? 'Sending…' : `Request ${day} · ${slot} Dhaka`}
      </button>
    </form>
  )
}

export function QuotePanel({ dark, toast }) {
  const content = useContent()
  const types = [
    { id: 'website', label: 'Business Website', base: content.prices.website },
    { id: 'shopify', label: 'Shopify Store', base: content.prices.shopify },
    { id: 'webapp', label: 'Custom Web App', base: content.prices.webapp },
    { id: 'agent', label: 'AI Booking Agent', base: content.prices.agent },
  ]
  const extras = [
    { id: 'booking', label: 'Online booking / calendar', price: 299 },
    { id: 'payments', label: 'Payments & checkout', price: 249 },
    { id: 'ai', label: 'AI chat / automation', price: 499 },
    { id: 'branding', label: 'Logo & brand kit', price: 199 },
    { id: 'multilingual', label: 'Multilingual (EN + BN)', price: 149 },
  ]
  const [type, setType] = useState('website')
  const [pages, setPages] = useState(5)
  const [picked, setPicked] = useState([])
  const [rush, setRush] = useState(false)
  const [form, setForm] = useState({ name: '', email: '' })
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const base = types.find((t) => t.id === type).base
  const extraTotal = extras.filter((x) => picked.includes(x.id)).reduce((s, x) => s + x.price, 0)
  const subtotal = base + Math.max(0, pages - 5) * 40 + extraTotal
  const total = Math.round(subtotal * (rush ? 1.25 : 1))
  const low = total
  const high = Math.round(total * 1.3 / 10) * 10
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    const label = types.find((t) => t.id === type).label
    const message = `Quote estimate: ${label}, ~${pages} pages/screens, extras: ${picked.join(', ') || 'none'}${rush ? ', rush delivery' : ''}. Estimated range $${low}–$${high}.`
    const out = await submitLead('quote', { name: form.name, email: form.email, subject: `Quote request — ${label} ($${low}–$${high})`, message, meta: `${type}|${pages}|${picked.join('+')}|${rush ? 'rush' : 'standard'}` })
    setBusy(false)
    setStatus(out.ok ? 'Estimate sent to Shohrab — he will reply with a fixed quote.' : 'Could not send — please email siam.softwareengineer@gmail.com.')
    if (out.ok) toast && toast('Quote request sent to Shohrab')
  }
  return (
    <form onSubmit={submit} data-testid="quote-form" className={cardCls(dark)}>
      <h3 className="flex items-center gap-2 text-[17px] font-semibold"><Sparkles size={18} className="text-[var(--accent)]" /> Instant quote estimator</h3>
      <div className="mt-4 grid grid-cols-2 gap-2 max-[560px]:grid-cols-1" role="group" aria-label="Project type">
        {types.map((t) => (
          <button key={t.id} type="button" aria-pressed={type === t.id} onClick={() => setType(t.id)}
            className={`rounded-xl p-3.5 text-left ring-2 transition ${type === t.id ? 'ring-[var(--accent)]' : dark ? 'ring-white/10 hover:ring-white/25' : 'ring-black/[.07] hover:ring-black/20'} ${dark ? 'bg-white/[.04]' : 'bg-zinc-50'}`}>
            <span className="block text-[13.5px] font-semibold">{t.label}</span>
            <span className="text-[12px] opacity-60">from ${t.base}{t.id === 'agent' ? ` + $${content.prices.agentMonthly}/mo` : ''}</span>
          </button>
        ))}
      </div>
      <label className="mt-4 block text-[13px] font-medium">
        Pages / screens: <b>{pages}</b>
        <input type="range" min="1" max="30" value={pages} onChange={(e) => setPages(Number(e.target.value))} aria-label="Pages or screens" className="mt-1.5 w-full" />
      </label>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {extras.map((x) => (
          <button key={x.id} type="button" aria-pressed={picked.includes(x.id)} onClick={() => toggle(x.id)}
            className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 transition ${picked.includes(x.id) ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-zinc-50 ring-black/10 hover:bg-zinc-100'}`}>
            {x.label} +${x.price}
          </button>
        ))}
        <button type="button" aria-pressed={rush} onClick={() => setRush(!rush)}
          className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 transition ${rush ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-zinc-50 ring-black/10 hover:bg-zinc-100'}`}>
          Rush delivery +25%
        </button>
      </div>
      <div data-testid="quote-estimate" className="mt-4 rounded-xl bg-gradient-to-r from-pink-500/12 to-purple-600/12 p-4 text-center ring-1 ring-pink-500/25">
        <div className="text-[11.5px] font-semibold uppercase tracking-wider opacity-60">Estimated investment</div>
        <div className="text-[30px] font-bold leading-tight">${low.toLocaleString()} – ${high.toLocaleString()}</div>
        <div className="text-[12px] opacity-65">Honest range — fixed quote after a short discovery chat.</div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
        <input required aria-label="Quote name" className={fieldCls(dark)} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required aria-label="Quote email" type="email" className={fieldCls(dark)} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className="flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow transition hover:brightness-90 disabled:opacity-50">
          <Send size={15} /> {busy ? 'Sending…' : 'Email me this estimate'}
        </button>
        {status && <span data-testid="quote-status" className="text-[12.5px] font-medium text-[var(--accent)]">{status}</span>}
      </div>
    </form>
  )
}

export function NewsletterForm({ dark, toast }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    let ok = false
    try { await api('newsletter', { email }); ok = true } catch { /* fallback below */ }
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'newsletter', email, 'bot-field': '' }).toString(),
      })
      ok = ok || res.ok
    } catch { /* ignore */ }
    setStatus(ok ? 'Subscribed — welcome aboard!' : 'Could not subscribe right now.')
    if (ok) { setEmail(''); toast && toast('Subscribed to Shohrab’s newsletter') }
  }
  return (
    <form onSubmit={submit} data-testid="newsletter-form" className="flex flex-wrap items-center gap-2">
      <input required type="email" aria-label="Newsletter email" className={`${fieldCls(dark)} min-w-[200px] flex-1`} placeholder="Email for build-in-public updates" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit" className="flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-[13px] font-semibold text-white hover:brightness-90"><Mail size={14} /> Subscribe</button>
      {status && <span data-testid="newsletter-status" className="w-full text-[12.5px] font-medium text-[var(--accent)]">{status}</span>}
    </form>
  )
}

export function ChatPanel({ dark }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [name, setName] = useState(() => localStorage.getItem('shohrabos-chat-name') || '')
  const [email, setEmail] = useState(() => localStorage.getItem('shohrabos-chat-email') || '')
  const [online, setOnline] = useState(false)
  const [status, setStatus] = useState('')
  const scrollRef = useRef(null)
  const poll = () => api('chat-poll', { session: sessionId() })
    .then((out) => { setMessages(out.messages || []); setOnline(!!out.adminOnline) })
    .catch(() => {})
  useEffect(() => {
    poll()
    const t = setInterval(poll, 5000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { scrollRef.current?.scrollTo({ top: 999999, behavior: 'smooth' }) }, [messages])
  const send = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setInput('')
    try {
      localStorage.setItem('shohrabos-chat-name', name)
      localStorage.setItem('shohrabos-chat-email', email)
      const out = await api('chat-send', { session: sessionId(), text, name, email })
      setMessages(out.messages || [])
      setOnline(!!out.adminOnline)
      setStatus('')
    } catch (err) {
      setStatus(err.message || 'Could not send — try Mail instead.')
    }
  }
  return (
    <div data-testid="chat-panel" className="flex h-full min-h-[420px] flex-col">
      <div className={`flex flex-wrap items-center gap-2 border-b px-5 py-3 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${online ? 'bg-emerald-500' : 'bg-zinc-400'}`} />
        <b className="text-[14px]">Chat with Shohrab</b>
        <span className="text-[12px] opacity-65">{online ? 'Shohrab is online now' : 'Shohrab replies when online — leave your email for a reply'}</span>
      </div>
      <div ref={scrollRef} className="thin-scroll min-h-0 flex-1 space-y-3 overflow-auto p-5">
        {messages.length === 0 && (
          <p className="mx-auto max-w-sm pt-10 text-center text-[13.5px] leading-relaxed opacity-65">
            Say hello, ask about a project, or pitch your idea. This is a real inbox — Shohrab reads and replies here.
          </p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'visitor' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed shadow-sm ${m.from === 'visitor' ? 'rounded-br-md bg-[var(--accent)] text-white' : dark ? 'rounded-bl-md bg-white/10' : 'rounded-bl-md bg-zinc-100'}`}>
              {m.text}
              <span className={`mt-1 block text-[10.5px] ${m.from === 'visitor' ? 'text-white/70' : 'opacity-50'}`}>{m.from === 'shohrab' ? 'Shohrab · ' : ''}{new Date(m.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className={`border-t p-4 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
        <div className="mb-2 grid grid-cols-2 gap-2 max-[560px]:grid-cols-1">
          <input aria-label="Chat name" className={fieldCls(dark)} placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
          <input aria-label="Chat email" type="email" className={fieldCls(dark)} placeholder="Email for reply (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <input aria-label="Chat message" className={`${fieldCls(dark)} flex-1`} placeholder="Message Shohrab…" maxLength={600} value={input} onChange={(e) => setInput(e.target.value)} />
          <button type="submit" disabled={!input.trim()} className="flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-[13px] font-semibold text-white hover:brightness-90 disabled:opacity-50"><Send size={14} /> Send</button>
        </div>
        {status && <p className="mt-2 text-[12.5px] font-medium text-red-500">{status}</p>}
      </form>
    </div>
  )
}

// ---------------- Admin ----------------
export function AdminPanel({ dark, toast }) {
  const [stage, setStage] = useState('loading') // loading | setup | login | ready
  const [pin, setPin] = useState('')
  const [token, setToken] = useState(() => sessionStorage.getItem('shohrabos-admin-token') || '')
  const [tab, setTab] = useState('Inbox')
  const [error, setError] = useState('')
  const [leads, setLeads] = useState([])
  const [stats, setStats] = useState(null)
  const [threads, setThreads] = useState([])
  const [notes, setNotes] = useState([])
  const [subs, setSubs] = useState([])
  const [replyText, setReplyText] = useState({})
  const content = useContent()
  const [draft, setDraft] = useState(null)

  useEffect(() => { if (!draft) setDraft({ ...content, prices: { ...content.prices } }) }, [content, draft])
  useEffect(() => {
    if (token) { setStage('ready'); return }
    api('admin-status').then((out) => setStage(out.setup ? 'setup' : 'login')).catch(() => setStage('login'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const loadAll = async (tk = token) => {
    if (!tk) return
    try {
      const [inbox, analytics, chat, guest, news] = await Promise.all([
        api('admin-inbox', { token: tk }), api('admin-analytics', { token: tk }),
        api('admin-chat-list', { token: tk }), api('admin-guestbook', { token: tk }),
        api('admin-newsletter', { token: tk }),
      ])
      setLeads(inbox.leads || []); setStats(analytics); setThreads(chat.threads || [])
      setNotes(guest.notes || []); setSubs(news.subscribers || [])
    } catch (err) {
      if (/login/i.test(err.message)) { setToken(''); sessionStorage.removeItem('shohrabos-admin-token'); setStage('login') }
      setError(err.message)
    }
  }
  useEffect(() => { if (stage === 'ready') loadAll() // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage])

  const auth = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const out = await api(stage === 'setup' ? 'admin-setup' : 'admin-login', { pin })
      setToken(out.token)
      sessionStorage.setItem('shohrabos-admin-token', out.token)
      setPin('')
      setStage('ready')
      toast && toast(stage === 'setup' ? 'Admin PIN set — welcome, Shohrab' : 'Welcome back, Shohrab')
    } catch (err) { setError(err.message) }
  }

  if (stage !== 'ready') {
    return (
      <div data-testid="admin-auth" className="mx-auto max-w-sm p-6">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg"><Shield size={30} /></span>
        <h3 className="mt-4 text-center text-[20px] font-semibold">{stage === 'setup' ? 'Set your admin PIN' : 'ShohrabOS Admin'}</h3>
        <p className="mt-1 text-center text-[13px] leading-relaxed opacity-65">
          {stage === 'setup'
            ? 'First visit: create the PIN only you know. It unlocks inbox, chat replies, analytics and site content.'
            : 'Enter your PIN to open the inbox, chat, analytics and content controls.'}
        </p>
        <form onSubmit={auth} className="mt-5 space-y-3">
          <input required type="password" aria-label="Admin PIN" autoComplete="current-password" className={`${fieldCls(dark)} text-center text-[18px] tracking-[.3em]`} placeholder="••••" value={pin} onChange={(e) => setPin(e.target.value)} />
          <button type="submit" className="w-full rounded-md bg-[var(--accent)] px-5 py-3 text-[14px] font-semibold text-white shadow hover:brightness-90">
            {stage === 'setup' ? 'Create PIN & open admin' : 'Unlock admin'}
          </button>
          {error && <p data-testid="admin-error" className="text-center text-[13px] font-medium text-red-500">{error}</p>}
        </form>
      </div>
    )
  }

  const days = stats ? Object.entries(stats.days || {}).sort().slice(-14) : []
  const appTotals = {}
  days.forEach(([, d]) => Object.entries(d.apps || {}).forEach(([a, n]) => { appTotals[a] = (appTotals[a] || 0) + n }))
  const maxDay = Math.max(1, ...days.map(([, d]) => d.total || 0))
  const tabs = [['Inbox', Inbox], ['Chat', MessageSquare], ['Analytics', BarChart3], ['Content', Megaphone], ['Guestbook', Users], ['Newsletter', Mail]]

  const saveContent = async () => {
    try {
      await api('admin-content-set', { token, ...draft })
      window.dispatchEvent(new Event('shohrabos-content-refresh'))
      toast && toast('Site content updated live')
    } catch (err) { setError(err.message) }
  }
  const exportCsv = () => {
    const csv = 'email,subscribed_at\n' + subs.map((s) => `${s.email},${new Date(s.at).toISOString()}`).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'shohrabos-newsletter.csv'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div data-testid="admin-panel" className="p-5 max-[700px]:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="mr-2 flex items-center gap-2 text-[18px] font-semibold"><Shield size={19} className="text-[var(--accent)]" /> Admin</h3>
        {tabs.map(([label, Icon]) => (
          <button key={label} aria-pressed={tab === label} onClick={() => setTab(label)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 transition ${tab === label ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-zinc-50 ring-black/10 hover:bg-zinc-100'}`}>
            <Icon size={13} /> {label}
            {label === 'Inbox' && leads.some((l) => !l.read) && <span className="rounded-full bg-[#c42b1c] px-1.5 text-[10px] font-bold text-white">{leads.filter((l) => !l.read).length}</span>}
          </button>
        ))}
        <button onClick={() => loadAll()} aria-label="Refresh admin data" className={`ml-auto rounded-md p-2 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}><RefreshCw size={15} /></button>
        <button onClick={() => { setToken(''); sessionStorage.removeItem('shohrabos-admin-token'); setStage('login') }} className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium ring-1 ${dark ? 'ring-white/15 hover:bg-white/10' : 'ring-black/10 hover:bg-black/5'}`}>Lock</button>
      </div>
      {error && <p className="mt-3 text-[13px] font-medium text-red-500">{error}</p>}

      {tab === 'Inbox' && (
        <div className="mt-4 space-y-2.5" data-testid="admin-inbox">
          {leads.length === 0 && <p className="py-10 text-center text-[13.5px] opacity-60">No leads yet — contact, booking and quote submissions land here (and in your email).</p>}
          {leads.map((l) => (
            <article key={l.id} className={`${cardCls(dark)} ${l.read ? 'opacity-75' : ''}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--accent)]/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">{l.kind}</span>
                <b className="text-[14px]">{l.subject || '(no subject)'}</b>
                {!l.read && <span className="rounded-full bg-[#c42b1c] px-2 py-0.5 text-[10.5px] font-bold text-white">NEW</span>}
                <span className="ml-auto text-[11.5px] opacity-55">{new Date(l.at).toLocaleString()}</span>
              </div>
              <p className="mt-1.5 whitespace-pre-wrap text-[13.5px] leading-relaxed opacity-85">{l.message}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[12.5px]">
                <span className="font-medium">{l.name}</span>
                <a className="text-[var(--accent)] underline" href={`mailto:${l.email}`}>{l.email}</a>
                {!l.read && <button onClick={async () => { await api('admin-lead-read', { token, id: l.id }); loadAll() }} className="rounded-md bg-[var(--accent)] px-2.5 py-1 font-medium text-white">Mark read</button>}
                <button aria-label={`Delete lead from ${l.name}`} onClick={async () => { await api('admin-lead-delete', { token, id: l.id }); loadAll() }} className="ml-auto rounded-md p-1.5 text-red-500 hover:bg-red-500/10"><Trash2 size={14} /></button>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'Chat' && (
        <div className="mt-4 space-y-3" data-testid="admin-chat">
          <label className="flex items-center gap-2.5 text-[13.5px] font-medium">
            <input type="checkbox" checked={!!draft?.adminOnline} onChange={async (e) => { const next = { ...draft, adminOnline: e.target.checked }; setDraft(next); await api('admin-content-set', { token, adminOnline: e.target.checked }); window.dispatchEvent(new Event('shohrabos-content-refresh')) }} className="h-4 w-4" />
            I am online — show “Shohrab is online” to visitors
          </label>
          {threads.length === 0 && <p className="py-8 text-center text-[13.5px] opacity-60">No chat threads yet.</p>}
          {threads.map((t) => (
            <article key={t.session} className={cardCls(dark)}>
              <div className="text-[13px] font-semibold">{t.name || 'Visitor'} {t.email && <a className="font-normal text-[var(--accent)] underline" href={`mailto:${t.email}`}>{t.email}</a>}</div>
              <div className="mt-2 space-y-1.5">
                {t.messages.slice(-8).map((m, i) => (
                  <p key={i} className={`rounded-xl px-3 py-2 text-[13px] ${m.from === 'shohrab' ? 'ml-8 bg-[var(--accent)] text-white' : dark ? 'mr-8 bg-white/8' : 'mr-8 bg-zinc-100'}`}>{m.text}</p>
                ))}
              </div>
              <form className="mt-3 flex gap-2" onSubmit={async (e) => { e.preventDefault(); const text = (replyText[t.session] || '').trim(); if (!text) return; await api('admin-chat-reply', { token, session: t.session, text }); setReplyText({ ...replyText, [t.session]: '' }); loadAll() }}>
                <input aria-label={`Reply to ${t.name || 'visitor'}`} className={`${fieldCls(dark)} flex-1`} placeholder="Reply as Shohrab…" value={replyText[t.session] || ''} onChange={(e) => setReplyText({ ...replyText, [t.session]: e.target.value })} />
                <button type="submit" className="rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-semibold text-white hover:brightness-90">Reply</button>
              </form>
            </article>
          ))}
        </div>
      )}

      {tab === 'Analytics' && (
        <div className="mt-4" data-testid="admin-analytics">
          <div className="grid grid-cols-3 gap-3 max-[640px]:grid-cols-1">
            {[['Events (14 days)', days.reduce((s, [, d]) => s + (d.total || 0), 0)], ['Total leads', stats?.leads ?? 0], ['Newsletter subscribers', stats?.subscribers ?? 0]].map(([label, value]) => (
              <div key={label} className={`${cardCls(dark)} text-center`}>
                <div className="text-[28px] font-bold leading-none">{value}</div>
                <div className="mt-1 text-[12px] opacity-60">{label}</div>
              </div>
            ))}
          </div>
          <h4 className="mb-2 mt-5 text-[14px] font-semibold">Activity per day</h4>
          <div className="flex h-28 items-end gap-1.5">
            {days.length === 0 && <p className="text-[13px] opacity-60">No events yet — visitor activity will chart here.</p>}
            {days.map(([day, d]) => (
              <div key={day} className="flex flex-1 flex-col items-center gap-1" title={`${day}: ${d.total} events`}>
                <div className="w-full rounded-t-md bg-gradient-to-t from-pink-500 to-purple-500" style={{ height: `${Math.max(4, ((d.total || 0) / maxDay) * 96)}px` }} />
                <span className="text-[9.5px] opacity-55">{day.slice(5)}</span>
              </div>
            ))}
          </div>
          <h4 className="mb-2 mt-5 text-[14px] font-semibold">Most-opened apps</h4>
          <div className="space-y-1.5">
            {Object.entries(appTotals).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([app, n]) => (
              <div key={app} className="flex items-center gap-3 text-[13px]">
                <span className="w-28 truncate font-medium capitalize">{app}</span>
                <span className={`h-2.5 flex-1 overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-black/[.07]'}`}>
                  <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(n / Math.max(1, ...Object.values(appTotals))) * 100}%` }} />
                </span>
                <b>{n}</b>
              </div>
            ))}
            {Object.keys(appTotals).length === 0 && <p className="text-[13px] opacity-60">No app opens recorded yet.</p>}
          </div>
        </div>
      )}

      {tab === 'Content' && draft && (
        <div className="mt-4 space-y-4" data-testid="admin-content">
          <div className={cardCls(dark)}>
            <h4 className="text-[14.5px] font-semibold">Availability</h4>
            <div className="mt-2.5 flex gap-2">
              {[['available', 'Available'], ['busy', 'Busy']].map(([v, label]) => (
                <button key={v} aria-pressed={draft.availability === v} onClick={() => setDraft({ ...draft, availability: v })}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold ring-1 ${draft.availability === v ? (v === 'available' ? 'bg-emerald-500 text-white ring-transparent' : 'bg-amber-500 text-white ring-transparent') : dark ? 'bg-white/8 ring-white/12' : 'bg-zinc-50 ring-black/10'}`}>{label}</button>
              ))}
            </div>
            <input aria-label="Availability message" className={`${fieldCls(dark)} mt-3`} value={draft.availabilityMessage} onChange={(e) => setDraft({ ...draft, availabilityMessage: e.target.value })} placeholder="Availability message shown across the site" />
          </div>
          <div className={cardCls(dark)}>
            <h4 className="text-[14.5px] font-semibold">Announcement banner</h4>
            <input aria-label="Announcement banner" className={`${fieldCls(dark)} mt-2.5`} value={draft.announcement} onChange={(e) => setDraft({ ...draft, announcement: e.target.value })} placeholder="e.g. Now booking June projects — 2 slots left (empty = hidden)" />
            <h4 className="mt-4 text-[14.5px] font-semibold">Featured project</h4>
            <input aria-label="Featured project" className={`${fieldCls(dark)} mt-2.5`} value={draft.featuredProject} onChange={(e) => setDraft({ ...draft, featuredProject: e.target.value })} />
          </div>
          <div className={cardCls(dark)}>
            <h4 className="text-[14.5px] font-semibold">Prices (USD)</h4>
            <div className="mt-3 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
              {[['website', 'Business Website'], ['shopify', 'Shopify Store'], ['webapp', 'Custom Web App'], ['agent', 'AI Booking Agent'], ['agentMonthly', 'Agent monthly']].map(([k, label]) => (
                <label key={k} className="text-[12.5px] font-medium opacity-80">
                  {label}
                  <input type="number" min="1" aria-label={`Price ${label}`} className={`${fieldCls(dark)} mt-1`} value={draft.prices[k]} onChange={(e) => setDraft({ ...draft, prices: { ...draft.prices, [k]: Number(e.target.value) } })} />
                </label>
              ))}
            </div>
          </div>
          <button onClick={saveContent} className="rounded-md bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-[14px] font-semibold text-white shadow hover:brightness-110">Publish changes live</button>
        </div>
      )}

      {tab === 'Guestbook' && (
        <div className="mt-4 space-y-2" data-testid="admin-guestbook">
          {notes.map((n) => (
            <div key={n.id} className={`${cardCls(dark)} flex items-start gap-3`}>
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px]">{n.message}</p>
                <p className="mt-0.5 text-[12px] opacity-60">— {n.name}{n.seed ? ' (seed)' : ''}</p>
              </div>
              <button aria-label={`Moderate delete note by ${n.name}`} onClick={async () => { await api('guestbook-delete', { id: n.id, token }); loadAll() }} className="rounded-md p-2 text-red-500 hover:bg-red-500/10"><Trash2 size={15} /></button>
            </div>
          ))}
        </div>
      )}

      {tab === 'Newsletter' && (
        <div className="mt-4" data-testid="admin-newsletter">
          <button onClick={exportCsv} disabled={!subs.length} className="flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-[13px] font-semibold text-white hover:brightness-90 disabled:opacity-50"><Download size={14} /> Export CSV ({subs.length})</button>
          <div className="mt-3 space-y-1.5">
            {subs.map((s) => (
              <div key={s.email} className={`${cardCls(dark)} flex items-center justify-between py-3 text-[13.5px]`}>
                <span className="font-medium">{s.email}</span>
                <span className="text-[12px] opacity-55">{new Date(s.at).toLocaleDateString()}</span>
              </div>
            ))}
            {subs.length === 0 && <p className="py-8 text-center text-[13.5px] opacity-60">No subscribers yet.</p>}
          </div>
        </div>
      )}
    </div>
  )
}
