import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search, LayoutGrid, Globe, Folder, FolderOpen, Settings, Terminal, Mail, FileText,
  Trash2, Monitor, Code, Briefcase, User, Store, Wifi, Volume2, BatteryMedium,
  ChevronUp, Bell, Power, Moon, Bluetooth, Plane, Sun, X, Minus, Square,
  ChevronRight, ArrowLeft, ArrowRight, RotateCw, Lock, Home, Star, Clock,
  Calendar, CloudSun, Github, Linkedin, ExternalLink, Download, Send, MapPin,
  Award, Layers, Database, Server, Smartphone, ShoppingBag, Sparkles, Check,
  LayoutDashboard, MoreHorizontal, Palette, Info, Cpu, HardDrive, Shield, Zap,
  FileCode, GitBranch, RefreshCw, Eye, List, MessageSquare, ChevronDown,
  Calculator, Image as ImageIcon, Paintbrush, StickyNote, Eraser, Scissors,
  Copy, Clipboard, Pencil, Share2, ArrowUpDown, Camera, Circle as CircleIcon, PaintBucket, Plus,
  Maximize2, Minimize2, Bomb, VolumeX, Sunset, Smile, Keyboard, Play, DownloadCloud,
  Flag, Timer, QrCode, Volume1, Trophy, Apple, Printer, BarChart3, BadgeCheck,
  PenLine, Heart, Target, Pin, Rocket, Crown, Medal, Command, LogOut, MousePointerClick,
} from 'lucide-react'
import shohrabPhoto from './assets/shohrab.jpg'
import qrShohrabos from './assets/qr-shohrabos.png'
import { api, submitLead, trackRemote, useContent, AvailabilityBadge, AnnouncementBanner, PresencePill, ContactForm, BookingPanel, QuotePanel, NewsletterForm, ChatPanel, AdminPanel } from './dynamic.jsx'

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/md-shohrab-hossain-dev',
  github: 'https://github.com/engsiam',
  site: 'https://infinisoftech.com',
  email: 'siam.softwareengineer@gmail.com',
}

const PROJECTS = [
  { name: 'INFINISOFT TECHNOLOGY', tag: 'Software agency', desc: 'Custom software, websites and apps built to grow client revenue — premium design, honest pricing from $499.', tech: ['Next.js', 'React', 'Node.js'], color: 'from-pink-500 to-purple-600', link: LINKS.site },
  { name: 'WagScout', tag: 'AI booking agent', desc: 'Missed-call text-back and AI chat booking for pet groomers, with reminders and an owner dashboard.', tech: ['AI Agent', 'Next.js', 'Twilio'], color: 'from-teal-400 to-emerald-600', link: 'https://wagscout.netlify.app' },
  { name: 'Reelora', tag: 'Content automation', desc: 'Turns source videos into original, approval-first reels and schedules 3–5 posts a day per Facebook Page.', tech: ['Automation', 'AI Voice', 'n8n'], color: 'from-violet-500 to-indigo-600' },
  { name: 'HOMAM', tag: 'E-commerce', desc: 'Skincare storefront at homam.shop with product storytelling, offers and a mobile-first checkout flow.', tech: ['Shopify', 'Branding', 'SEO'], color: 'from-amber-400 to-rose-500', link: 'https://homam.shop' },
  { name: 'BoltArc', tag: 'Rust desktop tool', desc: 'Fast Windows archive tool with right-click ZIP in one click — built in Rust, shipped on GitHub.', tech: ['Rust', 'Windows', 'Open Source'], color: 'from-sky-400 to-blue-600', link: LINKS.github },
  { name: 'CaptionForge Studio', tag: 'Offline Windows app', desc: 'Offline subtitle studio: transcription, editing, batch queue and export — no cloud, no subscription lock-in.', tech: ['Tauri', 'Rust', 'Whisper'], color: 'from-fuchsia-500 to-purple-700' },
  { name: 'Kodmora LMS', tag: 'Learning platform', desc: 'JavaScript and Rust courses with narrated lessons, quizzes, login, enrollment and a teacher studio.', tech: ['Next.js', 'Supabase', 'Vercel'], color: 'from-orange-400 to-red-500', link: 'https://kodmora.vercel.app' },
  { name: 'AgencyOps API', tag: 'Backend sample', desc: 'Production-style REST API with Swagger docs and 22/22 passing tests — proof of backend craft.', tech: ['Node.js', 'MongoDB', 'Swagger'], color: 'from-slate-500 to-slate-800', link: 'https://github.com/engsiam/agencyops-api' },
]

const SKILLS = [
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'React Native'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Laravel', 'REST APIs', 'Rust'] },
  { group: 'Database & Cloud', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Vercel', 'Netlify'] },
  { group: 'Commerce & Growth', items: ['Shopify', 'SEO', 'AI Automation', 'Video Audits', 'Branding'] },
]


const SERVICES = [
  { name: 'Business Website', price: '$499', unit: 'starting at', desc: 'Premium design, mobile-first, SEO-ready — built to turn visitors into customers.', icon: Globe, color: 'from-sky-400 to-blue-600' },
  { name: 'Custom Web App', price: '$999', unit: 'starting at', desc: 'Dashboards, booking systems and internal tools that save your team hours every day.', icon: LayoutDashboard, color: 'from-violet-400 to-purple-600' },
  { name: 'Shopify Store', price: '$699', unit: 'starting at', desc: 'Store setup, theme customisation, products, payments and launch support.', icon: ShoppingBag, color: 'from-emerald-400 to-teal-600' },
  { name: 'AI Booking Agent', price: '$499', unit: '+ $149/mo', desc: 'Missed-call text-back, AI chat booking, reminders and an owner dashboard.', icon: Sparkles, color: 'from-amber-400 to-orange-600' },
]

const JOBS = [
  { period: 'Jun 2024 — Present', role: 'Full-Stack Engineer & Tech Entrepreneur', org: 'INFINISOFT TECHNOLOGY', desc: 'Custom software, websites and apps for clients — premium UI/UX, e-commerce, AI automation and revenue-focused delivery.' },
  { period: 'Jan 2022 — Mar 2024', role: 'Software Engineer', org: 'CodeThinker', desc: 'Built and maintained production web applications across the full stack, from database design to polished frontends.' },
  { period: '2017 — 2022', role: 'Software Developer', org: 'DIPTI', desc: 'Started the professional journey building websites and business software for local and international clients.' },
  { period: '2014 — 2017', role: 'BSc in Computer Science & Engineering', org: 'Bangladesh University', desc: 'Computer science foundation — algorithms, databases, software engineering and systems.' },
]

const SITE_URL = 'https://shohrabos.netlify.app'
const deepLink = (app, extra = '') => `${SITE_URL}/?app=${app}${extra}`

// ---- Privacy-friendly local analytics (this device only, no external tracker) ----
function readAnalytics() {
  try { return JSON.parse(localStorage.getItem('shohrabos-analytics')) || { appOpens: {}, events: {}, total: 0 } }
  catch { return { appOpens: {}, events: {}, total: 0 } }
}
function trackEvent(event, data = {}) {
  try {
    const a = readAnalytics()
    a.total = (a.total || 0) + 1
    a.events[event] = (a.events[event] || 0) + 1
    if (event === 'app_open' && data.app) a.appOpens[data.app] = (a.appOpens[data.app] || 0) + 1
    localStorage.setItem('shohrabos-analytics', JSON.stringify(a))
  } catch { /* storage unavailable */ }
  // gtag / dataLayer-ready hook — no external tracker is loaded by this site.
  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event, ...data })
    if (['app_open','recruiter_mode','os_switch','share','tour_finish','achievement_unlock','guestbook_note'].includes(event)) trackRemote(event, data)
    if (typeof window.gtag === 'function') window.gtag('event', event, data)
  } catch { /* ignore */ }
}

// ---- Achievements ----
const ACHIEVEMENTS = [
  { id: 'first-signin', name: 'Welcome aboard', desc: 'Sign in to ShohrabOS for the first time', icon: Rocket },
  { id: 'terminal', name: 'Power user', desc: 'Open the Terminal', icon: Terminal },
  { id: 'neofetch', name: 'System inspector', desc: 'Run neofetch in the Terminal', icon: Cpu },
  { id: 'bsod', name: 'Blue screen survivor', desc: 'Find the hidden BSOD easter egg', icon: Zap },
  { id: 'snapped', name: 'Snap master', desc: 'Snap a window to a layout zone', icon: LayoutGrid },
  { id: 'snap-assist', name: 'Perfect pair', desc: 'Use Snap Assist to fill the other half', icon: Layers },
  { id: 'mines-played', name: 'Mine sweeper', desc: 'Play a game of Minesweeper', icon: Bomb },
  { id: 'mines-won', name: 'Minefield hero', desc: 'Win a game of Minesweeper', icon: Crown },
  { id: 'tour', name: 'Guided guest', desc: 'Finish the guided tour', icon: Play },
  { id: 'explorer-all', name: 'Desktop explorer', desc: 'Open every app on the desktop', icon: Target, progress: true },
  { id: 'night-owl', name: 'Night owl', desc: 'Visit after 11 PM', icon: Moon },
  { id: 'recruiter', name: 'Thirty seconds', desc: 'Open the 30-second recruiter portfolio', icon: BadgeCheck },
  { id: 'mac-mode', name: 'Think different', desc: 'Switch ShohrabOS to Mac mode', icon: Apple },
  { id: 'shared', name: 'Spread the word', desc: 'Share a deep link to an app', icon: Share2 },
  { id: 'fullscreen', name: 'Full immersion', desc: 'Use full screen mode', icon: Maximize2 },
  { id: 'os-hopper', name: 'OS Hopper', desc: 'Try Windows, macOS and Linux modes', icon: Layers },
]
function readAchievements() {
  try { return JSON.parse(localStorage.getItem('shohrabos-achievements')) || {} } catch { return {} }
}
function readOpenedApps() {
  try { return JSON.parse(localStorage.getItem('shohrabos-opened-apps')) || [] } catch { return [] }
}
const unlockAchievement = (id) => { if (window.__shohrabUnlock) window.__shohrabUnlock(id) }

const APPS = {
  about: { title: 'About Me', sub: 'This PC', icon: Monitor, grad: 'from-sky-400 to-blue-600', w: 920, h: 600 },
  explorer: { title: 'File Explorer', sub: 'Projects', icon: Folder, grad: 'from-amber-300 to-yellow-500', w: 940, h: 600 },
  projects: { title: 'Projects', sub: 'Selected work', icon: Briefcase, grad: 'from-indigo-400 to-violet-600', w: 960, h: 620 },
  vscode: { title: 'Visual Studio Code', sub: 'skills.ts', icon: Code, grad: 'from-blue-500 to-sky-600', w: 940, h: 600 },
  experience: { title: 'Experience', sub: 'Journey', icon: Award, grad: 'from-rose-400 to-pink-600', w: 860, h: 620 },
  edge: { title: 'Microsoft Edge', sub: 'INFINISOFT', icon: Globe, grad: 'from-teal-400 to-blue-600', w: 980, h: 640 },
  terminal: { title: 'Terminal', sub: 'PowerShell', icon: Terminal, grad: 'from-zinc-700 to-zinc-900', w: 820, h: 520 },
  store: { title: 'Services Store', sub: 'Hire me', icon: Store, grad: 'from-cyan-400 to-sky-600', w: 920, h: 600 },
  mail: { title: 'Mail', sub: 'Contact', icon: Mail, grad: 'from-blue-400 to-indigo-600', w: 860, h: 600 },
  resume: { title: 'Resume.pdf', sub: 'Document', icon: FileText, grad: 'from-red-400 to-rose-600', w: 820, h: 640 },
  settings: { title: 'Settings', sub: 'Personalization', icon: Settings, grad: 'from-slate-400 to-slate-600', w: 940, h: 620 },
  recycle: { title: 'Recycle Bin', sub: 'Old versions', icon: Trash2, grad: 'from-sky-300 to-cyan-500', w: 760, h: 500 },
  copilot: { title: 'Copilot', sub: 'Ask about Shohrab', icon: Sparkles, grad: 'from-pink-400 via-amber-300 to-sky-500', w: 860, h: 640 },
  calculator: { title: 'Calculator', sub: 'Standard', icon: Calculator, grad: 'from-zinc-600 to-zinc-800', w: 420, h: 620 },
  notepad: { title: 'Notepad', sub: 'Untitled', icon: StickyNote, grad: 'from-sky-400 to-blue-600', w: 820, h: 560 },
  paint: { title: 'Paint', sub: 'Untitled', icon: Paintbrush, grad: 'from-amber-300 to-orange-500', w: 940, h: 640 },
  photos: { title: 'Photos', sub: 'Gallery', icon: ImageIcon, grad: 'from-cyan-400 to-violet-600', w: 940, h: 620 },
  clock: { title: 'Clock', sub: 'World clock', icon: Clock, grad: 'from-zinc-700 to-zinc-900', w: 860, h: 560 },
  taskmgr: { title: 'Task Manager', sub: 'Processes', icon: LayoutDashboard, grad: 'from-sky-500 to-blue-700', w: 820, h: 560 },
  minesweeper: { title: 'Minesweeper', sub: 'Classic game', icon: Bomb, grad: 'from-zinc-600 to-zinc-900', w: 520, h: 640 },
  maps: { title: 'Maps', sub: 'Dhaka · Bangladesh', icon: MapPin, grad: 'from-emerald-400 to-teal-600', w: 920, h: 620 },
  achievements: { title: 'Achievements', sub: 'Trophy cabinet', icon: Trophy, grad: 'from-amber-400 to-orange-600', w: 880, h: 620 },
  guestbook: { title: 'Guestbook', sub: 'Sticky-note wall', icon: PenLine, grad: 'from-pink-400 to-rose-600', w: 940, h: 640 },
}

const WALLPAPERS = [
  { name: 'Bloom — Blue', base: 'linear-gradient(135deg,#7db9e8 0%,#4a90d9 34%,#1b5fb8 68%,#0b3d91 100%)', blobs: ['#bfe3ff', '#5ea9ec', '#1c6dd9', '#0a2f6e', '#8fd0ff'] },
  { name: 'Bloom — Dark', base: 'linear-gradient(135deg,#1c2f52 0%,#12264d 40%,#081733 75%,#040b1e 100%)', blobs: ['#3d6db5', '#1e4a8f', '#0d2c63', '#050f28', '#5b93d8'] },
  { name: 'INFINISOFT — Pink Purple', base: 'linear-gradient(135deg,#f6c6e3 0%,#d97bc0 32%,#9b4dca 66%,#4c1d95 100%)', blobs: ['#ffd9f2', '#f08fd0', '#b45fe0', '#5b21b6', '#f9a8d4'] },
  { name: 'Bloom — Teal', base: 'linear-gradient(135deg,#a7e8dd 0%,#4fc4b5 34%,#128a7d 68%,#065f56 100%)', blobs: ['#d2fff4', '#6fd8c6', '#14a08d', '#04463f', '#99f6e4'] },
  { name: 'Ubuntu — Aubergine', base: 'linear-gradient(135deg,#77216f 0%,#5e2750 38%,#2c001e 78%,#1a0013 100%)', blobs: ['#e95420', '#77216f', '#5e2750', '#2c001e', '#f47421'] },
]

function WindowsLogo({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <rect x="4" y="4" width="44" height="44" rx="3" fill="#00adef" />
      <rect x="52" y="4" width="44" height="44" rx="3" fill="#00adef" opacity=".82" />
      <rect x="4" y="52" width="44" height="44" rx="3" fill="#00adef" opacity=".82" />
      <rect x="52" y="52" width="44" height="44" rx="3" fill="#0078d4" />
    </svg>
  )
}

function FolderIcon({ size = 48, tint = null }) {
  const back = tint || '#f7b731'
  const front = tint || '#ffd54f'
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
      <path d="M8 26a6 6 0 0 1 6-6h24l8 9h40a6 6 0 0 1 6 6v8H8z" fill={back} />
      <path d="M8 38h84v36a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z" fill={front} />
      <path d="M8 38h84l-6 10H14z" fill="rgba(255,255,255,.45)" />
      <path d="M8 74h84v0a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z" fill="rgba(0,0,0,.08)" />
    </svg>
  )
}

function AppGlyph({ app, size = 40 }) {
  const a = APPS[app]
  if (!a) return null
  const Icon = a.icon
  const box = { width: size, height: size }
  if (app === 'explorer') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <path d="M10 30a6 6 0 0 1 6-6h22l8 9h38a6 6 0 0 1 6 6v6H10z" fill="#f7b731" />
        <path d="M10 42h80v30a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="#ffd54f" />
        <path d="M10 42h80l-6 10H16z" fill="rgba(255,255,255,.5)" />
        <rect x="34" y="76" width="32" height="7" rx="2" fill="#4a90d9" />
        <path d="M42 80h16l3 9H39z" fill="#2f6fb4" />
      </svg>
    )
  }
  if (app === 'edge') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <defs>
          <linearGradient id="edge-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#37c6f4" /><stop offset=".55" stopColor="#0f7bd7" /><stop offset="1" stopColor="#0b4fa8" />
          </linearGradient>
          <linearGradient id="edge-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#35d0ba" /><stop offset="1" stopColor="#7be3a8" />
          </linearGradient>
        </defs>
        <path d="M86 58c3-22-12-40-34-42C28 14 12 30 12 50c0 6 2 10 5 10 4 0 5-4 8-8 4-6 11-9 19-8 13 2 20 12 18 24-2 10-11 16-22 15-6 0-11-3-15-7 4 10 14 17 26 17 18 0 32-14 35-35z" fill="url(#edge-a)" />
        <path d="M14 72c8 12 22 18 36 15 16-3 28-16 31-32-6 12-18 19-32 18-12-1-22-7-28-17-4 5-6 10-7 16z" fill="url(#edge-b)" opacity=".95" />
      </svg>
    )
  }
  if (app === 'vscode') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <path d="M74 8 34 38 20 26 8 32v36l12 6 14-12 40 30 14-6V14z" fill="#0065a9" />
        <path d="M74 8 34 38v24l40 30 14-6V14z" fill="#007acc" />
        <path d="M74 22v56L48 50z" fill="#1f9cf0" />
        <path d="M20 26l14 12v24L20 74l-6-3V29z" fill="#ffffff" opacity=".92" />
      </svg>
    )
  }
  if (app === 'about') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="8" y="14" width="84" height="58" rx="5" fill="#2b2b2b" />
        <rect x="13" y="19" width="74" height="48" rx="2" fill="#4a90d9" />
        <path d="M13 67 45 19h20L36 67z" fill="rgba(255,255,255,.35)" />
        <path d="M42 74h16l3 10H39z" fill="#8a8a8a" />
        <rect x="30" y="84" width="40" height="5" rx="2" fill="#6e6e6e" />
      </svg>
    )
  }
  if (app === 'recycle') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <path d="M24 26h52l-5 58a8 8 0 0 1-8 7H37a8 8 0 0 1-8-7z" fill="rgba(180,220,245,.85)" stroke="#7fb6d9" strokeWidth="2" />
        <rect x="18" y="18" width="64" height="8" rx="3" fill="#9db8c6" />
        <path d="M38 44a14 14 0 0 1 22-6M62 62a14 14 0 0 1-22 6" fill="none" stroke="#2e9e5b" strokeWidth="6" strokeLinecap="round" />
        <path d="M62 30v10H52M38 76V66h10" fill="none" stroke="#2e9e5b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (app === 'settings') {
    return (
      <div style={box} className="grid place-items-center drop-shadow-md">
        <Settings size={size * 0.94} className="text-zinc-500" fill="#b8bcc2" strokeWidth={1.1} />
      </div>
    )
  }
  if (app === 'store') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <path d="M22 30h56l-4 56a8 8 0 0 1-8 7H34a8 8 0 0 1-8-7z" fill="#ffffff" stroke="#d4d4d4" strokeWidth="2" />
        <path d="M36 30v-4a14 14 0 0 1 28 0v4" fill="none" stroke="#8a8a8a" strokeWidth="6" />
        <rect x="36" y="44" width="13" height="13" fill="#f25022" /><rect x="51" y="44" width="13" height="13" fill="#7fba00" />
        <rect x="36" y="59" width="13" height="13" fill="#00a4ef" /><rect x="51" y="59" width="13" height="13" fill="#ffb900" />
      </svg>
    )
  }
  if (app === 'mail') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="8" y="22" width="84" height="56" rx="7" fill="#ffffff" stroke="#cfd8e3" strokeWidth="2" />
        <path d="M10 28l40 28 40-28" fill="none" stroke="#0f6cbd" strokeWidth="7" strokeLinejoin="round" />
        <path d="M10 76l30-24M90 76L60 52" stroke="#7db9e8" strokeWidth="5" strokeLinecap="round" />
      </svg>
    )
  }
  if (app === 'terminal') {
    return (
      <div style={box} className="grid place-items-center rounded-[20%] bg-[#0c0c0c] shadow-md ring-1 ring-white/20">
        <span className="font-mono font-bold text-white" style={{ fontSize: size * 0.34 }}>&gt;_</span>
      </div>
    )
  }
  if (app === 'copilot') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <defs>
          <linearGradient id="cop-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6c453" /><stop offset=".5" stopColor="#e86aa8" /><stop offset="1" stopColor="#6a5acd" /></linearGradient>
          <linearGradient id="cop-b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#37c6f4" /><stop offset="1" stopColor="#35d0ba" /></linearGradient>
        </defs>
        <path d="M50 8c14 12 14 30 0 42C36 38 36 20 50 8z" fill="url(#cop-a)" />
        <path d="M92 50c-12 14-30 14-42 0 12-14 30-14 42 0z" fill="url(#cop-b)" />
        <path d="M50 92C36 80 36 62 50 50c14 12 14 30 0 42z" fill="url(#cop-a)" opacity=".85" />
        <path d="M8 50c12-14 30-14 42 0-12 14-30 14-42 0z" fill="url(#cop-b)" opacity=".85" />
        <circle cx="50" cy="50" r="9" fill="#ffffff" opacity=".92" />
      </svg>
    )
  }
  if (app === 'calculator') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="14" y="6" width="72" height="88" rx="10" fill="#27272a" />
        <rect x="22" y="14" width="56" height="20" rx="4" fill="#e0f2fe" />
        <rect x="58" y="20" width="14" height="8" rx="2" fill="#0369a1" />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={22 + c * 15} y={42 + r * 15} width="11" height="11" rx="2.5"
            fill={r === 2 && c === 3 ? '#4cc2ff' : '#e4e4e7'} />
        )))}
      </svg>
    )
  }
  if (app === 'notepad') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="20" y="8" width="60" height="84" rx="6" fill="#ffffff" stroke="#cfd8e3" strokeWidth="2" />
        <rect x="20" y="8" width="60" height="16" rx="6" fill="#0f6cbd" />
        <path d="M30 40h40M30 54h40M30 68h26" stroke="#9db8c6" strokeWidth="6" strokeLinecap="round" />
      </svg>
    )
  }
  if (app === 'paint') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <path d="M50 10a40 40 0 1 0 0 80c6 0 8-4 8-8s-3-6-3-10 3-7 9-7h8a18 18 0 0 0 18-18C90 25 72 10 50 10z" fill="#f3e2c7" stroke="#d9b98a" strokeWidth="2" />
        <circle cx="32" cy="34" r="8" fill="#e81123" /><circle cx="54" cy="26" r="8" fill="#ffb900" />
        <circle cx="72" cy="42" r="8" fill="#107c10" /><circle cx="30" cy="58" r="8" fill="#0078d4" />
      </svg>
    )
  }
  if (app === 'photos') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="8" y="14" width="84" height="72" rx="8" fill="#ffffff" stroke="#cfd8e3" strokeWidth="2" />
        <circle cx="68" cy="36" r="9" fill="#ffb900" />
        <path d="M12 82 38 48l16 18 12-12 22 28z" fill="#35a06f" />
        <path d="M12 82 30 58l14 14-8 10z" fill="#0078d4" opacity=".85" />
      </svg>
    )
  }
  if (app === 'clock') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <circle cx="50" cy="50" r="42" fill="#1b1b1b" />
        <circle cx="50" cy="50" r="35" fill="#ffffff" />
        <path d="M50 50V30M50 50l14 8" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="50" r="4" fill="#e81123" />
      </svg>
    )
  }
  if (app === 'minesweeper') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="6" y="6" width="88" height="88" rx="14" fill="#3f3f46" />
        <g fill="#e4e4e7">
          <rect x="14" y="14" width="20" height="20" rx="3" opacity=".35" /><rect x="40" y="14" width="20" height="20" rx="3" opacity=".35" /><rect x="66" y="14" width="20" height="20" rx="3" opacity=".35" />
          <rect x="14" y="40" width="20" height="20" rx="3" opacity=".35" /><rect x="66" y="40" width="20" height="20" rx="3" opacity=".35" />
          <rect x="14" y="66" width="20" height="20" rx="3" opacity=".35" /><rect x="40" y="66" width="20" height="20" rx="3" opacity=".35" /><rect x="66" y="66" width="20" height="20" rx="3" opacity=".35" />
        </g>
        <circle cx="50" cy="50" r="13" fill="#18181b" />
        <path d="M50 30v6M50 64v6M30 50h6M64 50h6M36 36l4 4M60 60l4 4M64 36l-4 4M40 60l-4 4" stroke="#18181b" strokeWidth="5" strokeLinecap="round" />
        <circle cx="45" cy="45" r="3.5" fill="#fafafa" />
      </svg>
    )
  }
  if (app === 'maps') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="6" y="6" width="88" height="88" rx="14" fill="#dcfce7" />
        <path d="M6 38 C 30 30, 55 48, 94 34 L94 6 L6 6 Z" fill="#bbf7d0" />
        <path d="M6 78 C 34 66, 60 84, 94 70 L94 94 L6 94 Z" fill="#a7f3d0" />
        <path d="M14 94 C 30 64, 44 44, 86 14" fill="none" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" />
        <path d="M50 22c10 0 17 7 17 16 0 12-17 28-17 28S33 50 33 38c0-9 7-16 17-16z" fill="#e81123" />
        <circle cx="50" cy="38" r="6.5" fill="#ffffff" />
      </svg>
    )
  }
  if (app === 'achievements') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="6" y="6" width="88" height="88" rx="18" fill="#f59e0b" />
        <path d="M32 22h36v14a18 18 0 0 1-36 0z" fill="#fde68a" />
        <path d="M32 26H20a12 12 0 0 0 14 12M68 26h12a12 12 0 0 1-14 12" fill="none" stroke="#fde68a" strokeWidth="6" />
        <path d="M50 54v10M38 78h24M43 64h14l3 14H40z" fill="#92400e" />
        <path d="M50 30l3.2 6.5 7.1 1-5.1 5 1.2 7.1L50 46.3l-6.4 3.3 1.2-7.1-5.1-5 7.1-1z" fill="#f59e0b" />
      </svg>
    )
  }
  if (app === 'guestbook') {
    return (
      <svg style={box} viewBox="0 0 100 100" aria-hidden="true" className="drop-shadow-md">
        <rect x="14" y="16" width="64" height="64" rx="6" fill="#fbcfe8" transform="rotate(-6 46 48)" />
        <rect x="24" y="12" width="64" height="64" rx="6" fill="#fde68a" transform="rotate(5 56 44)" />
        <path d="M36 34h34M34 48h38M36 62h24" stroke="#92400e" strokeWidth="5" strokeLinecap="round" opacity=".65" transform="rotate(5 56 44)" />
        <circle cx="56" cy="16" r="6" fill="#e81123" />
      </svg>
    )
  }
  return (
    <div style={box} className={`grid place-items-center rounded-[22%] bg-gradient-to-br ${a.grad} shadow-md ring-1 ring-white/25`}>
      <Icon size={size * 0.56} className="text-white drop-shadow" strokeWidth={1.8} />
    </div>
  )
}

function Wallpaper({ index, dim = false }) {
  const wp = WALLPAPERS[index]
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: wp.base }}>
      <svg className="wallpaper-svg absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <filter id={`soft-${index}`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="55" />
          </filter>
        </defs>
        <g filter={`url(#soft-${index})`}>
          <ellipse cx="1080" cy="300" rx="620" ry="330" fill={wp.blobs[0]} opacity=".85" transform="rotate(-24 1080 300)" />
          <ellipse cx="1230" cy="470" rx="560" ry="270" fill={wp.blobs[1]} opacity=".9" transform="rotate(-18 1230 470)" />
          <ellipse cx="1320" cy="640" rx="520" ry="250" fill={wp.blobs[2]} opacity=".92" transform="rotate(-14 1320 640)" />
          <ellipse cx="1420" cy="820" rx="480" ry="230" fill={wp.blobs[3]} opacity=".95" transform="rotate(-10 1420 820)" />
          <ellipse cx="760" cy="180" rx="430" ry="200" fill={wp.blobs[4]} opacity=".55" transform="rotate(-28 760 180)" />
          <ellipse cx="300" cy="760" rx="520" ry="260" fill={wp.blobs[2]} opacity=".5" transform="rotate(-20 300 760)" />
        </g>
        <g fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2">
          <path d="M520 900 C 760 620, 980 470, 1600 300" opacity=".5" />
          <path d="M640 900 C 860 650, 1080 520, 1600 400" opacity=".35" />
          <path d="M430 900 C 680 590, 900 420, 1600 210" opacity=".3" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/10" />
      {dim && <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" />}
    </div>
  )
}

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}
const fmtTime = (d) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
const fmtDate = (d) => d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })
const fmtLong = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

// ---- Sound FX (WebAudio synth, no audio files) ----
let audioCtx = null
const soundConfig = { enabled: true, volume: 65 }
function playFx(kind) {
  if (!soundConfig.enabled || soundConfig.volume <= 0) return
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)()
    if (audioCtx.state === 'suspended') audioCtx.resume()
    const t = audioCtx.currentTime
    const master = audioCtx.createGain()
    master.gain.value = (soundConfig.volume / 100) * 0.16
    master.connect(audioCtx.destination)
    const tone = (freq, start, dur, type = 'sine', gain = 1) => {
      const osc = audioCtx.createOscillator()
      const g = audioCtx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, t + start)
      g.gain.setValueAtTime(0, t + start)
      g.gain.linearRampToValueAtTime(gain, t + start + 0.012)
      g.gain.exponentialRampToValueAtTime(0.0001, t + start + dur)
      osc.connect(g); g.connect(master)
      osc.start(t + start); osc.stop(t + start + dur + 0.05)
    }
    if (kind === 'signin') { tone(523.25, 0, 0.5); tone(659.25, 0.12, 0.5); tone(783.99, 0.24, 0.7); tone(1046.5, 0.36, 0.9, 'sine', 0.7) }
    else if (kind === 'open') { tone(660, 0, 0.14, 'sine', 0.6); tone(880, 0.05, 0.16, 'sine', 0.5) }
    else if (kind === 'close') { tone(520, 0, 0.14, 'sine', 0.5); tone(380, 0.05, 0.16, 'sine', 0.45) }
    else if (kind === 'snap') { tone(440, 0, 0.1, 'triangle', 0.8); tone(880, 0.06, 0.18, 'triangle', 0.7) }
    else if (kind === 'notify') { tone(987.77, 0, 0.35, 'sine', 0.7); tone(1318.5, 0.14, 0.45, 'sine', 0.6) }
    else if (kind === 'error') { tone(196, 0, 0.35, 'square', 0.35) }
    else { tone(740, 0, 0.07, 'sine', 0.45) } // click
  } catch { /* audio unavailable */ }
}

const TOUR_STEPS = [
  { app: 'about', title: 'Welcome to ShohrabOS', body: 'This is Md. Shohrab Hossain — full-stack engineer at INFINISOFT. Every window, icon and click here actually works.' },
  { app: 'projects', title: 'Real projects', body: 'Eight shipped products: agency site, AI booking agent, e-commerce, Rust desktop tools and more. Click any card for detail.' },
  { app: 'edge', title: 'The real website, inside Edge', body: 'Edge loads the original infinisoftech.com live inside the window — tabs, address bar and bookmarks all work.' },
  { app: 'terminal', payload: { autoType: 'neofetch' }, title: 'A branded Terminal', body: 'Type help, open projects, theme dark, wallpaper pink — or try bsod if you dare.' },
  { app: 'settings', payload: 'Personalization', title: 'Make it yours', body: 'Wallpaper, lock screen, accent colour and one-click theme packs. The theme even follows your PC automatically.' },
  { app: 'mail', title: 'Hire Shohrab', body: 'Websites and web apps from $499, built to grow revenue. Send a message — he replies personally.' },
]

const SHORTCUTS = [
  ['Win', 'Open / close Start'], ['Win + E', 'File Explorer'], ['Win + I', 'Settings'],
  ['Win + D', 'Show desktop'], ['Win + L', 'Lock screen'], ['Win + V', 'Clipboard history'],
  ['Win + .', 'Emoji panel'], ['Win + /', 'Keyboard shortcuts'], ['Win + Arrow', 'Snap window'],
  ['Alt + Tab', 'Switch apps'], ['Ctrl + Shift + Esc', 'Task Manager'], ['Esc', 'Close panel / exit full screen'],
]

const EMOJIS = ['😀','😄','😁','🤣','😊','😍','🤩','😎','🤔','👍','👏','🙏','🔥','✨','🎉','🚀','💡','💻','📱','🌐','❤️','💙','💜','⭐','🌟','⚡','🎯','🏆','💰','📈','🛒','🎨','🧠','🤖','👋','🙌','💪','👀','✅','❌','⏰','📅','✉️','📞','🏠','🌍','🇧🇩','🐅']

export default function App() {
  const params = useMemo(() => new URLSearchParams(window.location.search), [])
  const now = useClock()
  const [locked, setLocked] = useState(params.get('screen') !== 'desktop')
  const [lockStage, setLockStage] = useState('lock')
  // Theme follows the visitor's PC (system dark/light) until they choose otherwise.
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [themePref, setThemePrefState] = useState(() => params.get('theme') || localStorage.getItem('shohrabos-theme') || 'system')
  const theme = themePref === 'system' ? (systemDark ? 'dark' : 'light') : themePref
  const setThemePref = (value) => { setThemePrefState(value); localStorage.setItem('shohrabos-theme', value) }
  const setTheme = (value) => setThemePref(value)
  const wallpaperManual = useRef(params.has('wallpaper') || localStorage.getItem('shohrabos-wallpaper') !== null)
  const [wallpaper, setWallpaperState] = useState(() => {
    if (params.has('wallpaper')) return Number(params.get('wallpaper'))
    const saved = localStorage.getItem('shohrabos-wallpaper')
    if (saved !== null) return Number(saved)
    if (params.get('mode') === 'linux' || localStorage.getItem('shohrabos-os') === 'linux') return 4
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 1 : 0
  })
  const setWallpaper = (value) => { wallpaperManual.current = true; setWallpaperState(value); localStorage.setItem('shohrabos-wallpaper', String(value)) }
  const [toast, setToast] = useState(false)
  const [altTab, setAltTab] = useState(false)
  const [lockWallpaper, setLockWallpaperState] = useState(() => {
    const saved = localStorage.getItem('shohrabos-lock-wallpaper')
    return saved === null || saved === 'same' ? null : Number(saved)
  })
  const setLockWallpaper = (value) => {
    setLockWallpaperState(value)
    localStorage.setItem('shohrabos-lock-wallpaper', value === null ? 'same' : String(value))
  }
  const [iconSize, setIconSize] = useState('medium')
  const [desktopFolders, setDesktopFolders] = useState([])
  const [iconsSorted, setIconsSorted] = useState(false)
  const [contextSub, setContextSub] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [powerState, setPowerState] = useState('on') // on | sleep | restart | shutdown
  const [welcomeVisible, setWelcomeVisible] = useState(true)
  const [quickState, setQuickState] = useState(() => ({
    wifi: true, bluetooth: true, airplane: false, focus: false, volume: 65, sound: true,
    nightLight: localStorage.getItem('shohrabos-night-light') === '1',
  }))
  useEffect(() => {
    soundConfig.enabled = quickState.sound
    soundConfig.volume = quickState.volume
    localStorage.setItem('shohrabos-night-light', quickState.nightLight ? '1' : '0')
  }, [quickState.sound, quickState.volume, quickState.nightLight])
  const [taskbarMenu, setTaskbarMenu] = useState(null)
  const [accent, setAccent] = useState(() => localStorage.getItem('shohrabos-accent') || '#0067c0')
  const [brightness, setBrightness] = useState(100)
  const [isFullscreen, setIsFullscreen] = useState(false)
  useEffect(() => {
    const onFs = () => { setIsFullscreen(!!document.fullscreenElement); if (document.fullscreenElement) unlockAchievement('fullscreen') }
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { /* browser refused (e.g. iframe without permission) */ }
  }
  const [panel, setPanel] = useState(params.get('panel') || null)
  const [windows, setWindows] = useState([])
  const [selectedIcon, setSelectedIcon] = useState(null)
  const [contextMenu, setContextMenu] = useState(null)
  const [snapAssist, setSnapAssist] = useState(null) // { zone, sourceApp }
  const [clipboardItems, setClipboardItems] = useState([
    { text: LINKS.email, label: 'Email' },
    { text: 'https://shohrabos.netlify.app', label: 'This portfolio' },
    { text: LINKS.github, label: 'GitHub' },
    { text: LINKS.linkedin, label: 'LinkedIn' },
    { text: LINKS.site, label: 'INFINISOFT' },
  ])
  const [miniToast, setMiniToast] = useState('')
  const miniToastTimer = useRef(null)
  const [tourStep, setTourStep] = useState(null)
  const [bsod, setBsod] = useState(false)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [osMode, setOsModeState] = useState(() => {
    const m = params.get('mode')
    if (m === 'mac' || m === 'windows' || m === 'linux') return m
    const saved = localStorage.getItem('shohrabos-os')
    return saved === 'mac' || saved === 'linux' ? saved : 'windows'
  })
  const [recruiter, setRecruiter] = useState(params.get('mode') === 'recruiter')
  const [achievements, setAchievements] = useState(readAchievements)
  const [achievementToast, setAchievementToast] = useState(null)
  const achievementTimer = useRef(null)
  const mac = osMode === 'mac'
  const linux = osMode === 'linux'
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', osMode === 'linux' ? '#e95420' : accent)
    localStorage.setItem('shohrabos-accent', accent)
  }, [accent, osMode])
  const [osPicker, setOsPicker] = useState(false)
  const setOsMode = (mode) => {
    setOsModeState(mode)
    localStorage.setItem('shohrabos-os', mode)
    setPanel(null)
    trackEvent('os_switch', { mode })
    if (mode === 'mac') unlockAchievement('mac-mode')
    try {
      const visited = new Set(JSON.parse(localStorage.getItem('shohrabos-os-visited') || '[]'))
      visited.add(mode)
      localStorage.setItem('shohrabos-os-visited', JSON.stringify([...visited]))
      if (visited.has('windows') && visited.has('mac') && visited.has('linux')) unlockAchievement('os-hopper')
    } catch { /* ignore */ }
    // Linux gets its Aubergine wallpaper by default; switching back restores
    // the system default — only when the user never picked a wallpaper.
    if (!wallpaperManual.current) {
      if (mode === 'linux') setWallpaperState(4)
      else if (wallpaper === 4) setWallpaperState(systemDark ? 1 : 0)
    }
    setOsPicker(false)
    playFx('snap')
  }
  const enterRecruiter = () => {
    setRecruiter(true)
    setPanel(null)
    trackEvent('recruiter_mode')
    unlockAchievement('recruiter')
  }
  const shakeRestoreRef = useRef(null)
  const zRef = useRef(20)
  const metaRef = useRef({ down: false, used: false })
  const dark = theme === 'dark'

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      setSystemDark(e.matches)
      if (!wallpaperManual.current) setWallpaperState(e.matches ? 1 : 0)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setInstallPrompt(e) }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  const showMiniToast = (msg) => {
    setMiniToast(msg)
    clearTimeout(miniToastTimer.current)
    miniToastTimer.current = setTimeout(() => setMiniToast(''), 2600)
  }
  const copyWithToast = async (text, label = 'Copied to clipboard') => {
    try { await navigator.clipboard.writeText(text) } catch { /* clipboard unavailable */ }
    setClipboardItems((prev) => [{ text, label: 'Copied' }, ...prev.filter((i) => i.text !== text)].slice(0, 12))
    showMiniToast(`${label}: ${text.length > 42 ? text.slice(0, 42) + '…' : text}`)
    playFx('notify')
  }
  useEffect(() => { window.__shohrabCopy = copyWithToast })
  useEffect(() => { window.shohrabTrack = trackEvent }, [])
  useEffect(() => {
    window.__shohrabUnlock = (id) => {
      setAchievements((prev) => {
        if (prev[id]) return prev
        const next = { ...prev, [id]: Date.now() }
        try { localStorage.setItem('shohrabos-achievements', JSON.stringify(next)) } catch { /* ignore */ }
        const def = ACHIEVEMENTS.find((a) => a.id === id)
        if (def) {
          setAchievementToast(def)
          clearTimeout(achievementTimer.current)
          achievementTimer.current = setTimeout(() => setAchievementToast(null), 6500)
          playFx('notify')
          trackEvent('achievement_unlock', { id })
        }
        return next
      })
    }
  }, [])
  useEffect(() => { if (new Date().getHours() >= 23) unlockAchievement('night-owl') }, [])
  useEffect(() => {
    if (params.get('mode') === 'recruiter') { unlockAchievement('recruiter'); trackEvent('recruiter_mode') }
    if (params.get('mode') === 'mac') unlockAchievement('mac-mode')
    if (['windows', 'mac', 'linux'].includes(params.get('mode'))) {
      try {
        const visited = new Set(JSON.parse(localStorage.getItem('shohrabos-os-visited') || '[]'))
        visited.add(params.get('mode'))
        localStorage.setItem('shohrabos-os-visited', JSON.stringify([...visited]))
        if (visited.size >= 3) unlockAchievement('os-hopper')
      } catch { /* ignore */ }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const shareDeepLink = (app) => {
    copyWithToast(deepLink(app, mac ? '&mode=mac' : ''), 'Deep link copied')
    trackEvent('share', { app })
    unlockAchievement('shared')
  }

  const remainingZone = (zone) => {
    const candidates = [
      { x: 0, y: zone.y, w: zone.x, h: zone.h },
      { x: zone.x + zone.w, y: zone.y, w: 1 - zone.x - zone.w, h: zone.h },
      { x: zone.x, y: 0, w: zone.w, h: zone.y },
      { x: zone.x, y: zone.y + zone.h, w: zone.w, h: 1 - zone.y - zone.h },
    ].filter((c) => c.w > 0.12 && c.h > 0.12)
    return candidates.sort((a, b) => b.w * b.h - a.w * a.h)[0] || null
  }
  const maybeSnapAssist = (sourceApp, zone) => {
    playFx('snap')
    unlockAchievement('snapped')
    const others = windows.filter((w) => w.app !== sourceApp)
    const rest = remainingZone(zone)
    if (others.length && rest) setSnapAssist({ zone: rest, sourceApp })
    else setSnapAssist(null)
  }
  const applyZone = (app, zone) => {
    const vw = window.innerWidth
    const vh = window.innerHeight - 56
    patchWindow(app, {
      x: Math.round(zone.x * vw), y: Math.round(zone.y * vh),
      w: Math.round(zone.w * vw), h: Math.round(zone.h * vh),
      max: false, min: false, z: ++zRef.current,
    })
  }
  const startTour = () => {
    trackEvent('tour_start')
    setPanel(null)
    setTourStep(0)
    openApp(TOUR_STEPS[0].app, { payload: TOUR_STEPS[0].payload })
    playFx('notify')
  }
  const goTour = (step) => {
    if (step < 0 || step >= TOUR_STEPS.length) { setTourStep(null); return }
    setTourStep(step)
    trackEvent('tour_step', { step })
    openApp(TOUR_STEPS[step].app, { payload: TOUR_STEPS[step].payload })
    playFx('click')
  }
  const aeroShake = (app) => {
    if (shakeRestoreRef.current) {
      const restore = shakeRestoreRef.current
      shakeRestoreRef.current = null
      setWindows((prev) => prev.map((w) => (restore.includes(w.app) ? { ...w, min: false } : w)))
      showMiniToast('Windows restored')
    } else {
      const others = windows.filter((w) => w.app !== app && !w.min).map((w) => w.app)
      if (!others.length) return
      shakeRestoreRef.current = others
      setWindows((prev) => prev.map((w) => (w.app === app ? w : { ...w, min: true })))
      showMiniToast('Other windows minimized — shake again to restore')
    }
    playFx('snap')
  }

  const openApp = (app, opts = {}) => {
    if (!APPS[app]) return
    setPanel(null)
    setContextMenu(null)
    playFx('open')
    trackEvent('app_open', { app })
    if (app === 'terminal') unlockAchievement('terminal')
    try {
      const opened = readOpenedApps()
      if (!opened.includes(app)) {
        const next = [...opened, app]
        localStorage.setItem('shohrabos-opened-apps', JSON.stringify(next))
        if (Object.keys(APPS).every((a) => next.includes(a))) unlockAchievement('explorer-all')
      }
    } catch { /* ignore */ }
    setWindows((prev) => {
      const existing = prev.find((w) => w.app === app)
      if (existing) {
        return prev.map((w) => (w.app === app ? { ...w, min: false, z: ++zRef.current, payload: opts.payload ?? w.payload } : w))
      }
      const meta = APPS[app]
      const vw = window.innerWidth
      const vh = window.innerHeight
      const w = Math.min(meta.w, vw - 24)
      const h = Math.min(meta.h, vh - 84)
      const cascade = (prev.length % 5) * 34
      const x = Math.max(12, Math.min((vw - w) / 2 + cascade - 40, vw - w - 12))
      const y = Math.max(10, Math.min((vh - 56 - h) / 2 + cascade - 24, vh - 66 - h))
      return [...prev, { app, x, y, w, h, z: ++zRef.current, min: false, max: false, payload: opts.payload || null }]
    })
  }

  useEffect(() => {
    if (!locked && windows.length === 0) {
      const startApp = params.has('admin') ? 'settings' : params.get('app')
      if (startApp && APPS[startApp]) openApp(startApp, params.has('admin') ? { payload: 'Admin' } : {})
      else if (params.get('screen') === 'desktop' && params.get('clean') !== '1') openApp('about')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked])

  useEffect(() => {
    const onKey = (e) => {
      if (locked) {
        if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) signIn()
        return
      }
      if (bsod) { if (e.key === 'Escape' || e.key === 'Enter') setBsod(false); return }
      if (e.key === 'Escape') { setPanel(null); setContextMenu(null); setAltTab(false); setSnapAssist(null) }
      if (e.metaKey && e.key.toLowerCase() === 'v') { e.preventDefault(); setPanel((p) => (p === 'clipboard' ? null : 'clipboard')) }
      if (e.metaKey && e.key === '.') { e.preventDefault(); setPanel((p) => (p === 'emoji' ? null : 'emoji')) }
      if (e.metaKey && e.key === '/') { e.preventDefault(); setPanel((p) => (p === 'shortcuts' ? null : 'shortcuts')) }
      if (e.altKey && e.key === 'Tab') { e.preventDefault(); setAltTab(true) }
      if (e.metaKey && e.key.toLowerCase() === 'e') { e.preventDefault(); openApp('explorer') }
      if (e.metaKey && e.key.toLowerCase() === 'i') { e.preventDefault(); openApp('settings') }
      if (e.metaKey && e.key.toLowerCase() === 'd') { e.preventDefault(); setWindows((prev) => prev.map((w) => ({ ...w, min: true }))); setPanel(null) }
      if (e.metaKey && e.key.toLowerCase() === 'l') { e.preventDefault(); setLocked(true); setPanel(null) }
      if (e.key === 'Meta') { e.preventDefault(); metaRef.current = { down: true, used: false } }
      else if (e.metaKey && metaRef.current.down) metaRef.current.used = true
      if (e.ctrlKey && e.shiftKey && e.key === 'Escape') { e.preventDefault(); openApp('taskmgr') }
      if (e.metaKey && e.key.startsWith('Arrow')) {
        e.preventDefault()
        const activeWin = [...windows].filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]
        if (activeWin) {
          const vw = window.innerWidth
          const vh = window.innerHeight - 56
          if (e.key === 'ArrowLeft') { patchWindow(activeWin.app, { x: 0, y: 0, w: Math.floor(vw / 2), h: vh, max: false }); maybeSnapAssist(activeWin.app, { x: 0, y: 0, w: 0.5, h: 1 }) }
          if (e.key === 'ArrowRight') { patchWindow(activeWin.app, { x: Math.ceil(vw / 2), y: 0, w: Math.floor(vw / 2), h: vh, max: false }); maybeSnapAssist(activeWin.app, { x: 0.5, y: 0, w: 0.5, h: 1 }) }
          if (e.key === 'ArrowUp') patchWindow(activeWin.app, { max: true })
          if (e.key === 'ArrowDown') patchWindow(activeWin.app, activeWin.max ? { max: false } : { min: true })
        }
      }
    }
    const onKeyUp = (e) => {
      if (e.key === 'Alt') setAltTab(false)
      if (e.key === 'Meta') {
        if (metaRef.current.down && !metaRef.current.used) setPanel((p) => (p === 'start' ? null : 'start'))
        metaRef.current = { down: false, used: false }
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKeyUp)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKeyUp) }
  })

  const signIn = () => {
    if (lockStage !== 'lock') return
    unlockAchievement('first-signin')
    if (new Date().getHours() >= 23) unlockAchievement('night-owl')
    setLockStage('signin')
    playFx('signin')
    setTimeout(() => {
      setLocked(false)
      setLockStage('lock')
      if (!quickState.focus) { setToast(true); playFx('notify') }
      setTimeout(() => setToast(false), 7000)
      setTimeout(() => openApp(params.has('admin') ? 'settings' : (params.get('app') && APPS[params.get('app')] ? params.get('app') : 'about'), params.has('admin') ? { payload: 'Admin' } : {}), 350)
    }, 900)
  }

  const focusWindow = (app) => setWindows((prev) => prev.map((w) => (w.app === app ? { ...w, z: ++zRef.current } : w)))
  const closeWindow = (app) => { playFx('close'); setWindows((prev) => prev.filter((w) => w.app !== app)) }
  const patchWindow = (app, patch) => setWindows((prev) => prev.map((w) => (w.app === app ? { ...w, ...patch } : w)))
  const taskbarClick = (app) => {
    const win = windows.find((w) => w.app === app)
    if (!win) return openApp(app)
    const topZ = Math.max(...windows.filter((w) => !w.min).map((w) => w.z), 0)
    if (!win.min && win.z === topZ) patchWindow(app, { min: true })
    else patchWindow(app, { min: false, z: ++zRef.current })
    setPanel(null)
  }

  const baseDesktopIcons = ['about', 'recycle', 'edge', 'explorer', 'vscode', 'projects', 'resume', 'mail', 'photos', 'copilot', 'minesweeper', 'maps']
  const desktopIcons = iconsSorted
    ? [...baseDesktopIcons].sort((a, b) => APPS[a].title.localeCompare(APPS[b].title))
    : baseDesktopIcons
  const iconPx = iconSize === 'large' ? 54 : iconSize === 'small' ? 32 : 42
  const pinnedTaskbarApps = ['edge', 'explorer', 'store', 'projects', 'vscode', 'terminal', 'copilot', 'settings']
  const taskbarApps = [...pinnedTaskbarApps, ...windows.map((w) => w.app).filter((a) => !pinnedTaskbarApps.includes(a))]

  if (powerState === 'sleep') {
    return (
      <div className="grid h-full w-full cursor-pointer place-items-center bg-black text-white" onClick={() => setPowerState('on')}>
        <div className="text-center">
          <Moon size={44} className="mx-auto opacity-70" />
          <p className="mt-4 text-sm opacity-70">Sleeping — click or press any key to wake</p>
        </div>
      </div>
    )
  }
  if (powerState === 'shutdown') {
    return (
      <div className="grid h-full w-full place-items-center bg-black text-white">
        <div className="text-center">
          <button
            aria-label="Power on"
            onClick={() => { setPowerState('restart'); setTimeout(() => { setPowerState('on'); setLocked(true) }, 2200) }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-full ring-2 ring-white/40 transition hover:bg-white/10 hover:ring-white/70"
          >
            <Power size={28} />
          </button>
          <p className="mt-4 text-sm opacity-70">ShohrabOS is shut down — press power to start</p>
        </div>
      </div>
    )
  }
  if (powerState === 'restart') {
    return (
      <div className="grid h-full w-full place-items-center bg-black text-white">
        <div className="flex flex-col items-center">
          <WindowsLogo size={84} />
          <svg className="spinner-ring mt-12" width="34" height="34" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="4" /><path d="M45 25a20 20 0 0 0-20-20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></svg>
          <p className="mt-6 text-sm opacity-80">Restarting ShohrabOS…</p>
          <p className="mt-1 text-[11px] tracking-widest text-white/50">INFINISOFT TECHNOLOGY</p>
        </div>
      </div>
    )
  }


  if (bsod) {
    return (
      <div data-testid="bsod" className="grid h-full w-full cursor-pointer place-items-center bg-[#0a64c8] text-white" onClick={() => setBsod(false)}>
        <div className="max-w-xl px-8">
          <div className="text-[110px] font-light leading-none">:(</div>
          <p className="mt-8 text-[21px] leading-relaxed">Your ShohrabOS ran into a problem — just kidding. This is an easter egg from the Terminal. No portfolio was harmed.</p>
          <p className="mt-6 text-[14px] text-white/85">Stop code: TOO_MUCH_WOW · INFINISOFT TECHNOLOGY</p>
          <p className="mt-2 text-[14px] text-white/85">Click anywhere or press Esc to recover.</p>
        </div>
      </div>
    )
  }

  if (recruiter) {
    return (
      <RecruiterMode
        dark={dark}
        onToggleTheme={() => setThemePref(theme === 'dark' ? 'light' : 'dark')}
        onEnterOS={() => { setRecruiter(false); setLocked(false); setTimeout(() => openApp('about'), 150) }}
        copyWithToast={copyWithToast}
      />
    )
  }

  if (locked) {
    return (
      <div className="relative h-full w-full overflow-hidden text-white" onClick={signIn}>
        <Wallpaper index={lockWallpaper ?? wallpaper} />
        <div className={`relative z-10 flex h-full flex-col items-center ${lockStage === 'signin' ? 'justify-center' : 'pt-[13vh]'}`}>
          {lockStage === 'lock' ? (
            <div className="anim-fade flex flex-col items-center px-6 text-center">
              <div className="text-[clamp(64px,11vw,118px)] font-semibold leading-none tracking-tight drop-shadow-lg">
                {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false })}
              </div>
              <div className="mt-3 text-[clamp(17px,2.4vw,24px)] font-medium drop-shadow">{fmtLong(now)}</div>
              <div className="mt-10 flex items-center gap-3 rounded-2xl bg-black/25 px-4 py-3 text-left shadow-xl backdrop-blur-xl ring-1 ring-white/25">
                <img src={shohrabPhoto} alt="Md. Shohrab Hossain" className="h-11 w-11 rounded-full object-cover ring-2 ring-white/70" />
                <div>
                  <div className="text-sm font-semibold">Md. Shohrab Hossain</div>
                  <div className="text-xs text-white/85">Full-Stack Engineer · INFINISOFT</div>
                </div>
                <ChevronRight size={18} className="ml-2 text-white/80" />
              </div>
              <div className="mt-7" onClick={(e) => e.stopPropagation()}>
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[.18em] text-white/85 drop-shadow">Choose your OS</div>
                <div data-testid="lock-os-toggle" role="group" aria-label="Choose your OS" className="flex rounded-full bg-black/35 p-1.5 shadow-2xl backdrop-blur-xl ring-1 ring-white/35">
                  <button aria-label="Windows 11" aria-pressed={osMode === 'windows'} onClick={() => setOsMode('windows')}
                    className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition max-[560px]:px-3 max-[560px]:text-[12.5px] ${osMode === 'windows' ? 'bg-white text-zinc-900 shadow' : 'text-white hover:bg-white/15'}`}>
                    <WindowsLogo size={17} /> Windows 11
                  </button>
                  <button aria-label="macOS" aria-pressed={osMode === 'mac'} onClick={() => setOsMode('mac')}
                    className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition max-[560px]:px-3 max-[560px]:text-[12.5px] ${osMode === 'mac' ? 'bg-white text-zinc-900 shadow' : 'text-white hover:bg-white/15'}`}>
                    <Apple size={17} /> macOS
                  </button>
                  <button aria-label="Linux" aria-pressed={osMode === 'linux'} onClick={() => setOsMode('linux')}
                    className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition max-[560px]:px-3 max-[560px]:text-[12.5px] ${osMode === 'linux' ? 'bg-white text-zinc-900 shadow' : 'text-white hover:bg-white/15'}`}>
                    <span className="grid h-[17px] w-[17px] place-items-center rounded-full bg-[#e95420] text-[10px] font-black text-white">◉</span> Linux
                  </button>
                </div>
                <p className="mt-2.5 text-[12px] text-white/85 drop-shadow">Same portfolio, three operating systems — switch anytime.</p>
              </div>
              <p className="mt-6 animate-pulse text-sm text-white/90 drop-shadow">Click anywhere or press Enter to sign in</p>
            </div>
          ) : (
            <div className="anim-fade flex flex-col items-center">
              <img src={shohrabPhoto} alt="" className="h-36 w-36 rounded-full object-cover shadow-2xl ring-4 ring-white/50" />
              <div className="mt-5 text-3xl font-semibold drop-shadow">Md. Shohrab Hossain</div>
              <div className="mt-6 flex items-center gap-3 text-white/95">
                <svg className="spinner-ring" width="26" height="26" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="5" /><path d="M45 25a20 20 0 0 0-20-20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
                <span>Welcome</span>
              </div>
            </div>
          )}
        </div>
        <button
          aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
          title={isFullscreen ? 'Exit full screen (Esc)' : 'Full screen'}
          onClick={(e) => { e.stopPropagation(); toggleFullscreen() }}
          className="absolute right-6 top-6 z-10 flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 text-[13px] font-medium text-white shadow-xl backdrop-blur-xl ring-1 ring-white/30 transition hover:bg-black/45"
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          {isFullscreen ? 'Exit full screen' : 'Full screen'}
        </button>
        <button
          aria-label="30-second portfolio"
          onClick={(e) => { e.stopPropagation(); enterRecruiter() }}
          className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-[13px] font-semibold text-white shadow-xl ring-1 ring-white/40 transition hover:brightness-110"
        >
          <BadgeCheck size={16} /> 30-second portfolio
        </button>
        <div className="absolute bottom-5 right-6 z-10 flex items-center gap-4 text-white drop-shadow">
          <Wifi size={19} /><Volume2 size={19} /><BatteryMedium size={22} />
        </div>
        <div className="absolute bottom-5 left-6 z-10 hidden text-xs text-white/85 drop-shadow sm:block">
          ShohrabOS · Portfolio Edition
        </div>
      </div>
    )
  }

  return (
    <div
      data-os={osMode}
      className={`relative h-full w-full overflow-hidden ${mac ? 'mac-mode' : ''} ${linux ? 'linux-mode' : ''} ${dark ? 'text-zinc-100' : 'text-zinc-900'}`}
      onClick={() => { setContextMenu(null); setTaskbarMenu(null) }}
      onContextMenu={(e) => {
        if (e.target === e.currentTarget || e.target.closest('[data-desktop]')) {
          e.preventDefault()
          setContextMenu({ x: Math.min(e.clientX, window.innerWidth - 250), y: Math.min(e.clientY, window.innerHeight - 330) })
          setPanel(null)
        }
      }}
    >
      <Wallpaper index={wallpaper} />
      <AnnouncementBanner dark={dark} topClass={mac || linux ? 'top-11' : 'top-3'} />
      {!mac && !linux && <div className="absolute left-[104px] top-4 z-[120] hidden lg:block"><PresencePill /></div>}
      {brightness < 100 && <div className="pointer-events-none absolute inset-0 z-[240] bg-black" style={{ opacity: (100 - brightness) / 160 }} />}
      {quickState.nightLight && (
        <div data-testid="night-light-overlay" className="pointer-events-none absolute inset-0 z-[245]" style={{ background: 'rgba(255,138,0,0.20)', mixBlendMode: 'multiply' }} />
      )}

      {/* Desktop icons */}
      <div data-desktop className={`absolute inset-0 ${mac ? 'bottom-[92px] top-7' : linux ? 'bottom-2 top-8 min-[701px]:left-[68px] max-[700px]:bottom-[76px]' : 'bottom-14'}`} onClick={() => { setPanel(null); setSelectedIcon(null) }}>
        <div key={refreshKey} className={`grid w-fit grid-flow-col grid-rows-5 gap-x-1 gap-y-1 p-3 max-[700px]:grid-rows-4 max-[700px]:p-2 ${mac ? 'ml-auto' : ''}`}>
          {desktopIcons.map((app) => (
            <button
              key={app}
              onDoubleClick={() => openApp(app)}
              onClick={(e) => { e.stopPropagation(); setSelectedIcon(app); if (window.innerWidth < 700) openApp(app) }}
              className={`flex w-[86px] flex-col items-center gap-1.5 rounded-md px-1 py-2.5 outline-none transition max-[700px]:w-[76px] ${selectedIcon === app ? 'bg-white/25 ring-1 ring-white/50' : 'hover:bg-white/15'}`}
            >
              <AppGlyph app={app} size={iconPx} />
              <span className="icon-label w-full break-words text-center text-[12px] leading-tight text-white max-[700px]:text-[10.5px]">{app === 'about' ? 'This PC' : APPS[app].title}</span>
            </button>
          ))}
          {desktopFolders.map((name) => (
            <button
              key={name}
              onDoubleClick={() => openApp('explorer')}
              onClick={(e) => { e.stopPropagation(); setSelectedIcon(name); if (window.innerWidth < 700) openApp('explorer') }}
              className={`flex w-[86px] flex-col items-center gap-1.5 rounded-md px-1 py-2.5 outline-none transition max-[700px]:w-[76px] ${selectedIcon === name ? 'bg-white/25 ring-1 ring-white/50' : 'hover:bg-white/15'}`}
            >
              <FolderIcon size={iconPx + 8} />
              <span className="icon-label w-full break-words text-center text-[12px] leading-tight text-white max-[700px]:text-[10.5px]">{name}</span>
            </button>
          ))}
        </div>

        {/* Desktop welcome card */}
        {welcomeVisible && (
        <div className={`absolute ${mac ? "left-5 top-12" : linux ? "right-5 top-12" : "right-5 top-5"} hidden w-[320px] rounded-2xl bg-black/25 p-5 text-white shadow-2xl backdrop-blur-xl ring-1 ring-white/25 xl:block`}>
          <button aria-label="Close welcome card" onClick={(e) => { e.stopPropagation(); setWelcomeVisible(false) }} className="absolute right-2.5 top-2.5 rounded-md p-1.5 text-white/75 hover:bg-white/15 hover:text-white">
            <X size={14} />
          </button>
          <div className="flex items-center gap-3">
            <img src={shohrabPhoto} alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-white/60" />
            <div>
              <div className="font-semibold leading-tight">Md. Shohrab Hossain</div>
              <div className="text-xs text-white/85">Full-Stack Engineer · Bangladesh</div>
            </div>
          </div>
          <div className="mt-3"><AvailabilityBadge dark /></div>
          <p className="mt-3 text-[13px] leading-relaxed text-white/92">
            I build websites, web apps and AI automation that grow revenue. Open <b>Projects</b> or press the Start button to explore.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={(e) => { e.stopPropagation(); openApp('projects') }} className="rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-[13px] font-medium shadow hover:brightness-90">View projects</button>
            <button onClick={(e) => { e.stopPropagation(); openApp('mail') }} className="rounded-md bg-white/20 px-3.5 py-1.5 text-[13px] font-medium ring-1 ring-white/40 hover:bg-white/30">Hire me</button>
            <button onClick={(e) => { e.stopPropagation(); startTour() }} className="flex items-center gap-1.5 rounded-md bg-white/20 px-3.5 py-1.5 text-[13px] font-medium ring-1 ring-white/40 hover:bg-white/30"><Play size={13} /> Take a tour</button>
            <button onClick={(e) => { e.stopPropagation(); enterRecruiter() }} className="flex items-center gap-1.5 rounded-md bg-gradient-to-r from-pink-500 to-purple-600 px-3.5 py-1.5 text-[13px] font-semibold ring-1 ring-white/40 hover:brightness-110"><BadgeCheck size={13} /> 30-second portfolio</button>
            <button aria-label="Switch operating system" onClick={(e) => { e.stopPropagation(); setOsPicker(true) }} className="flex items-center gap-1.5 rounded-md bg-white text-[13px] font-bold text-zinc-900 px-3.5 py-1.5 shadow ring-1 ring-white/60 hover:bg-zinc-100"><Layers size={13} /> Switch OS: {mac ? 'macOS' : linux ? 'Linux' : 'Windows'}</button>
          </div>
        </div>
        )}
      </div>

      {/* Windows */}
      {windows.map((win) => (
        <AppWindow
          key={win.app}
          win={win}
          dark={dark}
          accent={accent}
          onFocus={() => focusWindow(win.app)}
          onClose={() => closeWindow(win.app)}
          onPatch={(patch) => patchWindow(win.app, patch)}
          onSnap={(zone) => maybeSnapAssist(win.app, zone)}
          onShake={() => aeroShake(win.app)}
          osMode={osMode}
          onShare={() => shareDeepLink(win.app)}
        >
          <AppContent
            app={win.app}
            payload={win.payload}
            lockWallpaper={lockWallpaper}
            setLockWallpaper={setLockWallpaper}
            setThemePref={setThemePref}
            setWallpaper={setWallpaper}
            closeSelf={() => closeWindow(win.app)}
            windowsList={windows}
            closeApp={closeWindow}
            dark={dark}
            accent={accent}
            openApp={openApp}
            theme={theme}
            themePref={themePref}
            systemDark={systemDark}
            wallpaper={wallpaper}
            setAccent={setAccent}
            onBsod={() => { setBsod(true); playFx('error'); unlockAchievement('bsod') }}
            onFullscreen={toggleFullscreen}
            onTour={startTour}
            copyWithToast={copyWithToast}
            osMode={osMode}
            setOsMode={setOsMode}
            onRecruiter={enterRecruiter}
            achievements={achievements}
          />
        </AppWindow>
      ))}

      {/* Panels */}
      {panel === 'start' && (mac || linux) && (
        <Launchpad dark={dark} openApp={openApp} onClose={() => setPanel(null)} linux={linux} windows={windows} />
      )}
      {panel === 'start' && !mac && !linux && (
        <StartMenu dark={dark} openApp={openApp} onSearch={() => setPanel('search')} isFullscreen={isFullscreen} onFullscreen={toggleFullscreen}
          onRecruiter={enterRecruiter} onMac={() => setOsPicker(true)}
          onTour={startTour} onShortcuts={() => setPanel('shortcuts')}
          installPrompt={installPrompt} onInstall={async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice.catch(() => {}); setInstallPrompt(null) }}
          onPower={(action) => {
          setPanel(null)
          if (action === 'lock') setLocked(true)
          else if (action === 'sleep') setPowerState('sleep')
          else if (action === 'shutdown') setPowerState('shutdown')
          else if (action === 'restart') { setPowerState('restart'); setTimeout(() => { setPowerState('on'); setLocked(true) }, 2400) }
        }} />
      )}
      {panel === 'search' && <SearchPanel dark={dark} openApp={openApp} mac={mac} />}
      {panel === 'widgets' && <WidgetsPanel dark={dark} now={now} openApp={openApp} />}
      {panel === 'quick' && (
        <QuickSettings dark={dark} brightness={brightness} setBrightness={setBrightness} theme={theme} setTheme={setTheme} openApp={openApp} quickState={quickState} setQuickState={setQuickState} />
      )}
      {panel === 'calendar' && <CalendarPanel dark={dark} now={now} openApp={openApp} />}
      {panel === 'clipboard' && (
        <ClipboardPanel dark={dark} items={clipboardItems} setItems={setClipboardItems} copyWithToast={copyWithToast} />
      )}
      {panel === 'emoji' && (
        <PanelShell dark={dark} anim="anim-panel-right" className="bottom-[68px] right-3 w-[min(360px,calc(100vw-24px))] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[14px] font-semibold">Emoji</span>
            <span className="text-[11px] opacity-60">Win + . · click to copy</span>
          </div>
          <div className="grid grid-cols-8 gap-1">
            {EMOJIS.map((e) => (
              <button key={e} aria-label={`Emoji ${e}`} title={`Copy ${e}`} onClick={() => copyWithToast(e, 'Emoji copied')}
                className={`grid h-10 place-items-center rounded-md text-[20px] transition hover:scale-110 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}>{e}</button>
            ))}
          </div>
        </PanelShell>
      )}
      {panel === 'shortcuts' && (
        <PanelShell dark={dark} className="bottom-[68px] left-1/2 max-h-[calc(100dvh-84px)] w-[min(520px,calc(100vw-16px))] -translate-x-1/2 overflow-auto p-6 thin-scroll">
          <div className="flex items-center gap-2.5">
            <Keyboard size={20} className="text-[var(--accent)]" />
            <h2 className="text-[18px] font-semibold">Keyboard shortcuts</h2>
          </div>
          <div className="mt-4 space-y-1">
            {SHORTCUTS.map(([keys, desc]) => (
              <div key={keys} className={`flex items-center justify-between rounded-md px-3 py-2 text-[13px] ${dark ? 'bg-white/[.05]' : 'bg-black/[.03]'}`}>
                <span className="opacity-80">{desc}</span>
                <kbd className={`rounded px-2 py-0.5 font-mono text-[12px] ring-1 ${dark ? 'bg-white/10 ring-white/15' : 'bg-white ring-black/10'}`}>{keys}</kbd>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12.5px] opacity-65">Tip: hover a window's maximize button for Snap Layouts, shake a titlebar to minimize everything else.</p>
        </PanelShell>
      )}

      {snapAssist && (
        <div
          data-testid="snap-assist"
          className="absolute z-[205] grid place-items-center bg-black/45 backdrop-blur-[3px]"
          style={{
            left: `${snapAssist.zone.x * 100}%`, top: `${snapAssist.zone.y * (100 - 5600 / window.innerHeight)}%`,
            width: `${snapAssist.zone.w * 100}%`, height: `calc(${snapAssist.zone.h * 100}% - ${snapAssist.zone.h * 56}px)`,
          }}
          onClick={() => setSnapAssist(null)}
        >
          <div className="max-w-[92%] p-4" onClick={(e) => e.stopPropagation()}>
            <p className="mb-3 text-center text-[13px] font-medium text-white drop-shadow">Snap Assist — pick a window for this space</p>
            <div className="flex flex-wrap justify-center gap-3">
              {windows.filter((w) => w.app !== snapAssist.sourceApp).map((w) => (
                <button
                  key={w.app}
                  aria-label={`Snap assist ${APPS[w.app].title}`}
                  onClick={() => { applyZone(w.app, snapAssist.zone); setSnapAssist(null); playFx('snap'); unlockAchievement('snap-assist') }}
                  className={`panel-shadow flex w-[168px] flex-col items-center gap-2 rounded-xl px-4 py-5 transition hover:-translate-y-1 ${dark ? 'acrylic-dark text-zinc-100' : 'acrylic-light text-zinc-900'}`}
                >
                  <AppGlyph app={w.app} size={52} />
                  <span className="w-full truncate text-center text-[13px] font-semibold">{APPS[w.app].title}</span>
                  <span className="text-[11px] opacity-65">{APPS[w.app].sub}</span>
                </button>
              ))}
            </div>
            <button onClick={() => setSnapAssist(null)} className="mx-auto mt-4 block rounded-md bg-white/20 px-4 py-1.5 text-[12.5px] font-medium text-white ring-1 ring-white/40 hover:bg-white/30">
              Dismiss (Esc)
            </button>
          </div>
        </div>
      )}

      {tourStep !== null && (
        <div data-testid="tour-card" className={`panel-shadow anim-panel-left absolute bottom-[68px] left-3 z-[235] w-[min(350px,calc(100vw-24px))] rounded-xl p-5 ${dark ? 'acrylic-dark' : 'acrylic-light'}`} onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">Guided tour · {tourStep + 1} of {TOUR_STEPS.length}</span>
            <button aria-label="End tour" onClick={() => setTourStep(null)} className={`rounded-md p-1 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><X size={15} /></button>
          </div>
          <h3 className="mt-2 text-[17px] font-semibold">{TOUR_STEPS[tourStep].title}</h3>
          <p className="mt-1 text-[13px] leading-relaxed opacity-80">{TOUR_STEPS[tourStep].body}</p>
          <div className="mt-3 flex gap-1.5">
            {TOUR_STEPS.map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= tourStep ? 'bg-[var(--accent)]' : dark ? 'bg-white/20' : 'bg-black/15'}`} />
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <button aria-label="Tour back" disabled={tourStep === 0} onClick={() => goTour(tourStep - 1)}
              className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium ring-1 transition disabled:opacity-40 ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10'}`}>Back</button>
            {tourStep < TOUR_STEPS.length - 1 ? (
              <button aria-label="Tour next" onClick={() => goTour(tourStep + 1)} className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-[13px] font-medium text-white shadow-sm transition hover:brightness-90">Next</button>
            ) : (
              <button aria-label="Tour finish" onClick={() => { setTourStep(null); unlockAchievement('tour'); trackEvent('tour_finish'); showMiniToast('Tour complete — hire Shohrab from Mail') }} className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-[13px] font-medium text-white shadow-sm transition hover:brightness-90">Finish</button>
            )}
            <button aria-label="Skip tour" onClick={() => setTourStep(null)} className="ml-auto text-[12.5px] opacity-65 hover:opacity-100">Skip</button>
          </div>
        </div>
      )}

      {miniToast && (
        <div data-testid="mini-toast" className={`panel-shadow anim-panel-up absolute bottom-[68px] left-1/2 z-[236] -translate-x-1/2 rounded-full px-4 py-2 text-[13px] font-medium ${dark ? 'acrylic-dark text-zinc-100' : 'acrylic-light text-zinc-900'}`}>
          {miniToast}
        </div>
      )}

      {achievementToast && (
        <button
          data-testid="achievement-toast"
          onClick={() => { setAchievementToast(null); openApp('achievements') }}
          className={`panel-shadow anim-panel-right absolute bottom-[68px] right-3 z-[238] flex w-[320px] max-w-[calc(100vw-24px)] items-center gap-3 rounded-xl p-4 text-left ${dark ? 'acrylic-dark' : 'acrylic-light'}`}
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow"><Trophy size={21} /></span>
          <span className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-500">Achievement unlocked</span>
            <span className="block truncate text-[14px] font-semibold">{achievementToast.name}</span>
            <span className="block truncate text-[12px] opacity-70">{achievementToast.desc}</span>
          </span>
        </button>
      )}

      {taskbarMenu && (
        <div
          className={`panel-shadow anim-fade absolute z-[225] w-[238px] rounded-lg p-1.5 text-[13px] ${dark ? 'acrylic-dark' : 'acrylic-light'}`}
          style={{ left: taskbarMenu.x, top: taskbarMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => { setTaskbarMenu(null); openApp('taskmgr') }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <LayoutDashboard size={16} className="opacity-80" /> Task Manager
          </button>
          <button onClick={() => { setTaskbarMenu(null); openApp('settings', { payload: 'Personalization' }) }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <Settings size={16} className="opacity-80" /> Taskbar settings
          </button>
          <button onClick={() => { setTaskbarMenu(null); toggleFullscreen() }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            {isFullscreen ? <Minimize2 size={16} className="opacity-80" /> : <Maximize2 size={16} className="opacity-80" />} {isFullscreen ? 'Exit full screen' : 'Full screen'}
          </button>
          <button
            onClick={() => {
              setTaskbarMenu(null)
              const anyVisible = windows.some((w) => !w.min)
              setWindows((prev) => prev.map((w) => ({ ...w, min: anyVisible })))
            }}
            className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
          >
            <Monitor size={16} className="opacity-80" /> Show the desktop
          </button>
        </div>
      )}
      {panel === 'hidden' && (
        <PanelShell dark={dark} anim="anim-panel-right" className="bottom-[68px] right-3 p-3">
          <div className="grid grid-cols-4 gap-1">
            {['copilot', 'terminal', 'settings', 'calculator', 'notepad', 'paint', 'photos', 'clock'].map((app) => (
              <button key={app} title={APPS[app].title} aria-label={APPS[app].title} onClick={() => openApp(app)} className={`grid h-11 w-11 place-items-center rounded-md ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}>
                <AppGlyph app={app} size={27} />
              </button>
            ))}
          </div>
        </PanelShell>
      )}

      {contextMenu && (
        <div
          className={`panel-shadow anim-fade absolute z-[220] w-[248px] rounded-lg p-1.5 text-[13px] ${dark ? 'acrylic-dark' : 'acrylic-light'}`}
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          {[
            { label: 'View', icon: Eye, sub: 'view' },
            { label: 'Sort by', icon: List, sub: 'sort' },
            { label: 'Refresh', icon: RefreshCw, action: () => { setRefreshKey((k) => k + 1); setContextMenu(null); setToast(true); setTimeout(() => setToast(false), 3500) } },
            { label: 'New folder', icon: Folder, action: () => { setDesktopFolders((f) => [...f, f.length ? `New folder (${f.length + 1})` : 'New folder']); setContextMenu(null) } },
            { label: isFullscreen ? 'Exit full screen' : 'Full screen', icon: isFullscreen ? Minimize2 : Maximize2, action: () => { setContextMenu(null); toggleFullscreen() } },
            { label: 'Display settings', icon: Monitor, action: () => openApp('settings', { payload: 'System' }) },
            { label: 'Personalize', icon: Palette, action: () => openApp('settings', { payload: 'Personalization' }) },
            { label: '30-second portfolio', icon: BadgeCheck, action: () => { setContextMenu(null); enterRecruiter() } },
            { label: mac ? 'Switch to Windows 11' : 'Switch to Mac mode', icon: mac ? LayoutGrid : Apple, action: () => { setContextMenu(null); setOsMode(mac ? 'windows' : 'mac') } },
          ].map((item, i) => (
            <div key={item.label}>
              {i === 3 && <div className={`my-1 h-px ${dark ? 'bg-white/15' : 'bg-black/10'}`} />}
              <button
                onClick={() => (item.sub ? setContextSub(contextSub === item.sub ? null : item.sub) : item.action())}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
              >
                <item.icon size={16} className="opacity-80" /> {item.label}
                {item.sub && <ChevronRight size={14} className={`ml-auto opacity-60 transition ${contextSub === item.sub ? 'rotate-90' : ''}`} />}
              </button>
              {item.sub === 'view' && contextSub === 'view' && (
                <div className={`ml-8 space-y-0.5 border-l pl-2 ${dark ? 'border-white/15' : 'border-black/10'}`}>
                  {[['large', 'Large icons'], ['medium', 'Medium icons'], ['small', 'Small icons']].map(([value, label]) => (
                    <button key={value} onClick={() => { setIconSize(value); setContextMenu(null); setContextSub(null) }} className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                      <span className="w-4">{iconSize === value && <Check size={13} />}</span> {label}
                    </button>
                  ))}
                </div>
              )}
              {item.sub === 'sort' && contextSub === 'sort' && (
                <div className={`ml-8 space-y-0.5 border-l pl-2 ${dark ? 'border-white/15' : 'border-black/10'}`}>
                  <button onClick={() => { setIconsSorted(true); setContextMenu(null); setContextSub(null) }} className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                    <span className="w-4">{iconsSorted && <Check size={13} />}</span> Name
                  </button>
                  <button onClick={() => { setIconsSorted(false); setContextMenu(null); setContextSub(null) }} className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                    <span className="w-4">{!iconsSorted && <Check size={13} />}</span> Default order
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {altTab && windows.length > 0 && (
        <div className="anim-fade absolute inset-0 z-[230] grid place-items-center bg-black/35 backdrop-blur-[3px]" onClick={() => setAltTab(false)}>
          <div className={`panel-shadow flex max-w-[92vw] gap-2 overflow-x-auto rounded-xl p-3 ${dark ? 'acrylic-dark' : 'acrylic-light'}`} onClick={(e) => e.stopPropagation()}>
            {[...windows].sort((a, b) => b.z - a.z).map((w) => (
              <button key={w.app} onClick={() => { patchWindow(w.app, { min: false, z: ++zRef.current }); setAltTab(false) }} className={`flex w-[150px] shrink-0 flex-col items-center gap-2.5 rounded-lg px-3 py-4 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}>
                <AppGlyph app={w.app} size={46} />
                <span className="w-full truncate text-center text-[12px] font-medium">{APPS[w.app].title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {toast && !quickState.focus && (
        <div
          className={`panel-shadow anim-panel-right absolute bottom-[68px] right-3 z-[215] flex w-[340px] max-w-[calc(100vw-24px)] items-start gap-3 rounded-xl p-4 text-left ${dark ? 'acrylic-dark' : 'acrylic-light'}`}
        >
          <img src={shohrabPhoto} alt="" className="h-11 w-11 rounded-full object-cover" />
          <span className="min-w-0">
            <span className="block text-[13.5px] font-semibold">Welcome to ShohrabOS</span>
            <span className="mt-0.5 block text-[12.5px] leading-snug opacity-75">Tip: switch between Windows, macOS and Linux anytime — same portfolio, three operating systems.</span>
            <span className="mt-2.5 flex gap-2">
              <button onClick={() => { setToast(false); setOsPicker(true) }} className="flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:brightness-90">
                <Layers size={13} /> Switch OS
              </button>
              <button onClick={() => { setToast(false); openApp('projects') }} className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium ring-1 ${dark ? 'ring-white/20 hover:bg-white/10' : 'ring-black/12 hover:bg-black/5'}`}>View projects</button>
            </span>
          </span>
          <button aria-label="Dismiss welcome tip" onClick={() => setToast(false)} className="ml-auto shrink-0 rounded-md p-1 opacity-60 hover:opacity-100"><X size={15} /></button>
        </div>
      )}

      {linux && (
        <>
          <LinuxTopBar dark={dark} now={now} windows={windows} openApp={openApp}
            onActivities={() => setPanel(panel === 'start' ? null : 'start')}
            onCalendar={() => setPanel(panel === 'calendar' ? null : 'calendar')}
            onSystem={() => setPanel(panel === 'quick' ? null : 'quick')}
            onSwitchOS={() => setOsPicker(true)} panel={panel} />
          <LinuxDock dark={dark} windows={windows} openApp={openApp}
            onShowApps={() => setPanel(panel === 'start' ? null : 'start')}
            showAppsActive={panel === 'start'}
            onSwitchOS={() => setOsPicker(true)} />
        </>
      )}

      {osPicker && (
        <div data-testid="os-picker" className="anim-fade absolute inset-0 z-[238] grid place-items-center bg-black/45 p-4 backdrop-blur-md" onClick={() => setOsPicker(false)}>
          <div className={`w-[min(560px,94vw)] rounded-3xl p-6 shadow-2xl ring-1 ${dark ? 'acrylic-dark text-zinc-100 ring-white/15' : 'acrylic-light text-zinc-900 ring-black/10'}`} onClick={(e) => e.stopPropagation()}>
            <h2 className="text-center text-[20px] font-bold">Choose your operating system</h2>
            <p className="mt-1 text-center text-[13px] opacity-65">Same portfolio, three desktops. Every app keeps working.</p>
            <div className="mt-5 grid grid-cols-3 gap-3 max-[560px]:grid-cols-1">
              {[
                ['windows', 'Windows 11', 'Start · taskbar · Snap', <WindowsLogo key="w" size={36} />],
                ['mac', 'macOS', 'Menu bar · Dock · Launchpad', <Apple key="m" size={36} />],
                ['linux', 'Linux', 'Ubuntu · Activities · Dock', <span key="l" className="grid h-9 w-9 place-items-center rounded-full bg-[#e95420] text-[17px] font-black text-white">◉</span>],
              ].map(([mode, label, desc, icon]) => (
                <button key={mode} aria-label={`Switch to ${label}`} aria-pressed={osMode === mode} onClick={() => setOsMode(mode)}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl p-5 text-center ring-2 transition hover:-translate-y-0.5 ${osMode === mode ? 'ring-[var(--accent)]' : dark ? 'ring-white/12 hover:ring-white/30' : 'ring-black/10 hover:ring-black/25'} ${dark ? 'bg-white/[.05]' : 'bg-white shadow-sm'}`}>
                  {icon}
                  <span className="font-bold">{label}</span>
                  <span className="text-[11.5px] opacity-60">{desc}</span>
                  {osMode === mode && <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10.5px] font-bold text-white">Current</span>}
                </button>
              ))}
            </div>
            <button onClick={() => setOsPicker(false)} className={`mt-5 w-full rounded-xl py-2.5 text-[13.5px] font-semibold ring-1 ${dark ? 'ring-white/15 hover:bg-white/10' : 'ring-black/10 hover:bg-black/5'}`}>Keep {mac ? 'macOS' : linux ? 'Linux' : 'Windows 11'}</button>
          </div>
        </div>
      )}

      {mac && (
        <>
          <MacMenuBar
            dark={dark} now={now} windows={windows} openApp={openApp}
            onRecruiter={enterRecruiter} onTour={startTour} onFullscreen={toggleFullscreen}
            isFullscreen={isFullscreen} onLock={() => { setPanel(null); setLocked(true) }}
            onSwitchWindows={() => setOsMode('windows')}
            onSwitchOS={() => setOsPicker(true)}
            onSpotlight={() => setPanel(panel === 'search' ? null : 'search')}
            onControlCenter={() => setPanel(panel === 'quick' ? null : 'quick')}
            onCalendar={() => setPanel(panel === 'calendar' ? null : 'calendar')}
            onLaunchpad={() => setPanel('start')}
            onShortcuts={() => setPanel('shortcuts')}
            onClipboard={() => setPanel('clipboard')}
            panel={panel}
          />
          <MacDock
            dark={dark} windows={windows} openApp={openApp}
            onLaunchpad={() => setPanel(panel === 'start' ? null : 'start')}
            launchpadActive={panel === 'start'}
            onRecruiter={enterRecruiter}
            onSwitchWindows={() => setOsPicker(true)}
          />
        </>
      )}

      {/* Taskbar */}
      {!mac && !linux && (
      <div
        className={`absolute inset-x-0 bottom-0 z-[200] flex h-14 items-center px-2 ${dark ? 'taskbar-dark' : 'taskbar-light'} border-t ${dark ? 'border-white/10' : 'border-black/10'}`}
        onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); setTaskbarMenu({ x: Math.min(e.clientX, window.innerWidth - 250), y: window.innerHeight - 190 }) }}
      >
        <button
          onClick={(e) => { e.stopPropagation(); setPanel(panel === 'widgets' ? null : 'widgets') }}
          className={`hidden items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left transition md:flex ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'} ${panel === 'widgets' ? (dark ? 'bg-white/12' : 'bg-black/8') : ''}`}
          title="Widgets" aria-label="Widgets"
        >
          <CloudSun size={24} className="text-amber-500" />
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold">28°C</span>
            <span className="block text-[11px] opacity-75">Dhaka · Sunny</span>
          </span>
        </button>

        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1 max-[700px]:gap-0.5">
          <TaskbarButton label="Start" active={panel === 'start'} dark={dark} onClick={() => setPanel(panel === 'start' ? null : 'start')}>
            <WindowsLogo size={24} />
          </TaskbarButton>
          <button
            title="Search" aria-label="Search"
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'search' ? null : 'search') }}
            className={`mx-0.5 hidden h-9 w-[168px] items-center gap-2.5 rounded-full px-3.5 text-[13px] shadow-sm ring-1 transition lg:flex ${dark ? 'bg-zinc-800/80 text-zinc-300 ring-white/15 hover:bg-zinc-700/80' : 'bg-white/90 text-zinc-500 ring-black/10 hover:bg-white'} ${panel === 'search' ? 'ring-2 ring-[var(--accent)]' : ''}`}
          >
            <Search size={15} /> Search
          </button>
          <TaskbarButton label="Search" active={panel === 'search'} dark={dark} hideDesktop onClick={() => setPanel(panel === 'search' ? null : 'search')}>
            <span className={`grid h-7 w-7 place-items-center rounded-full ${dark ? 'bg-zinc-700' : 'bg-white shadow ring-1 ring-black/10'}`}>
              <Search size={16} className={dark ? 'text-zinc-100' : 'text-zinc-700'} />
            </span>
          </TaskbarButton>
          <TaskbarButton label="Task View" dark={dark} hideMobile onClick={() => setAltTab((v) => !v)}>
            <svg width="24" height="24" viewBox="0 0 100 100" aria-hidden="true">
              <rect x="14" y="22" width="52" height="52" rx="6" fill={dark ? '#f3f3f3' : '#3b3b3b'} />
              <rect x="38" y="34" width="52" height="52" rx="6" fill={dark ? '#8a8a8a' : '#c8c8c8'} stroke={dark ? '#202020' : '#f3f3f3'} strokeWidth="5" />
            </svg>
          </TaskbarButton>
          {taskbarApps.map((app) => {
            const win = windows.find((w) => w.app === app)
            return (
              <TaskbarButton
                key={app}
                label={APPS[app].title}
                dark={dark}
                running={!!win}
                active={!!win && !win.min}
                hideMobile={['terminal', 'store', 'explorer', 'settings', 'copilot', 'projects', 'vscode'].includes(app) && !win}
                onClick={() => taskbarClick(app)}
                preview={win ? { app, title: APPS[app].title, sub: APPS[app].sub } : null}
                onPreviewClick={() => { patchWindow(app, { min: false, z: ++zRef.current }); setPanel(null) }}
                onPreviewClose={() => closeWindow(app)}
              >
                <AppGlyph app={app} size={29} />
              </TaskbarButton>
            )
          })}
        </div>

        <div className="ml-auto flex items-center gap-0.5">
          <button
            onClick={(e) => { e.stopPropagation(); setOsPicker(true) }}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-2 text-[12px] font-semibold ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
            title="Switch operating system (Windows / macOS / Linux)" aria-label="Switch operating system"
          >
            <Apple size={16} /> <span className="hidden min-[1500px]:inline">Switch OS</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'emoji' ? null : 'emoji') }}
            className={`hidden rounded-md p-2 sm:block ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'} ${panel === 'emoji' ? (dark ? 'bg-white/12' : 'bg-black/8') : ''}`}
            title="Emoji (Win + .)" aria-label="Emoji"
          >
            <Smile size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); toggleFullscreen() }}
            className={`rounded-md p-2 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'} ${isFullscreen ? (dark ? 'bg-white/12' : 'bg-black/8') : ''}`}
            title={isFullscreen ? 'Exit full screen (Esc)' : 'Full screen'}
            aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'hidden' ? null : 'hidden') }}
            className={`hidden rounded-md p-2 sm:block ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'} ${panel === 'hidden' ? (dark ? 'bg-white/12' : 'bg-black/8') : ''}`}
            title="Show hidden icons" aria-label="Show hidden icons"
          >
            <ChevronUp size={17} className={`transition ${panel === 'hidden' ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'quick' ? null : 'quick') }}
            className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'} ${panel === 'quick' ? (dark ? 'bg-white/12' : 'bg-black/8') : ''}`}
            title="Quick settings" aria-label="Quick settings"
          >
            {quickState.airplane
              ? <Plane size={16} className="max-[700px]:hidden" />
              : <Wifi size={17} className={`max-[700px]:hidden ${quickState.wifi ? '' : 'opacity-35'}`} />}
            <Volume2 size={17} className={`hidden sm:block ${quickState.volume === 0 ? 'opacity-35' : ''}`} />
            <BatteryMedium size={20} className="hidden sm:block" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'calendar' ? null : 'calendar') }}
            className={`rounded-md px-2.5 py-1 text-right leading-tight max-[700px]:hidden ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'} ${panel === 'calendar' ? (dark ? 'bg-white/12' : 'bg-black/8') : ''}`}
          >
            <span className="block text-[12px]">{fmtTime(now)}</span>
            <span className="hidden text-[12px] sm:block">{fmtDate(now)}</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'calendar' ? null : 'calendar') }}
            className={`relative rounded-md p-2 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
            title="Notifications" aria-label="Notifications"
          >
            <Bell size={17} />
            {!quickState.focus && <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-[#c42b1c] text-[9px] font-bold text-white">2</span>}
          </button>
          <button
            aria-label="Show desktop" title="Show desktop"
            onClick={(e) => {
              e.stopPropagation()
              const anyVisible = windows.some((w) => !w.min)
              setWindows((prev) => prev.map((w) => ({ ...w, min: anyVisible })))
              setPanel(null)
            }}
            className={`ml-1 hidden h-12 w-2 rounded-l border-l sm:block ${dark ? 'border-white/20 hover:bg-white/15' : 'border-black/15 hover:bg-black/10'}`}
          />
        </div>
      </div>
      )}
    </div>
  )
}

function TaskbarButton({ children, label, onClick, dark, active, running, hideMobile, hideDesktop, preview, onPreviewClick, onPreviewClose }) {
  const [hover, setHover] = useState(false)
  const timer = useRef(null)
  const open = () => { clearTimeout(timer.current); setHover(true) }
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setHover(false), 700) }
  return (
    <span className="group relative" onMouseEnter={open} onMouseLeave={closeSoon}>
    {running && preview && hover && (
      <span className="absolute bottom-full left-1/2 z-[215] -translate-x-1/2 pb-2">
        <span className={`panel-shadow anim-fade relative block w-[196px] rounded-lg p-3 ${dark ? 'acrylic-dark text-zinc-100' : 'acrylic-light text-zinc-900'}`}>
          <button
            aria-label={`Close ${preview.title}`}
            title={`Close ${preview.title}`}
            onClick={(e) => { e.stopPropagation(); setHover(false); onPreviewClose && onPreviewClose() }}
            className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-md transition hover:bg-[#c42b1c] hover:text-white"
          >
            <X size={13} />
          </button>
          <button
            aria-label={`Preview ${preview.title}`}
            onClick={(e) => { e.stopPropagation(); setHover(false); onPreviewClick && onPreviewClick() }}
            className="flex w-full flex-col items-center gap-1.5 rounded-md px-2 py-2 text-center"
          >
            <AppGlyph app={preview.app} size={46} />
            <span className="w-full truncate text-[12.5px] font-semibold">{preview.title}</span>
            <span className="text-[11px] opacity-65">{preview.sub} · click to open</span>
          </button>
        </span>
      </span>
    )}
    <button
      title={label}
      aria-label={label}
      onClick={(e) => { e.stopPropagation(); playFx('click'); onClick() }}
      className={`relative grid h-11 w-11 place-items-center rounded-md transition hover:-translate-y-0.5 ${hideMobile ? 'max-[700px]:hidden' : ''} ${hideDesktop ? 'lg:hidden' : ''} ${active ? (dark ? 'bg-white/14' : 'bg-black/8') : dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
    >
      {children}
      {running && (
        <span className={`absolute bottom-0.5 h-[3px] rounded-full transition-all ${active ? 'w-4 bg-[#4cc2ff]' : 'w-1.5 bg-zinc-400'}`} />
      )}
    </button>
    </span>
  )
}

function ClipboardPanel({ dark, items, setItems, copyWithToast }) {
  const [draft, setDraft] = useState('')
  return (
    <PanelShell dark={dark} anim="anim-panel-right" className="bottom-[68px] right-3 max-h-[calc(100dvh-84px)] w-[min(360px,calc(100vw-24px))] overflow-auto p-4 thin-scroll">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[14px] font-semibold"><Clipboard size={16} className="text-[var(--accent)]" /> Clipboard history</span>
        <span className="text-[11px] opacity-60">Win + V</span>
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const text = draft.trim()
          if (!text) return
          setItems((prev) => [{ text, label: 'Added by you' }, ...prev.filter((i) => i.text !== text)].slice(0, 12))
          setDraft('')
        }}
      >
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add text to clipboard history" aria-label="Add to clipboard"
          className={`min-w-0 flex-1 rounded-md px-3 py-2 text-[13px] outline-none ring-1 ${dark ? 'bg-white/8 ring-white/12' : 'bg-white ring-black/10'}`} />
        <button type="submit" className="shrink-0 rounded-md bg-[var(--accent)] px-3 py-2 text-[13px] font-medium text-white hover:brightness-90">Add</button>
      </form>
      <div className="mt-3 space-y-1.5">
        {items.map((item, i) => (
          <button key={`${item.text}-${i}`} aria-label={`Copy ${item.label}`} onClick={() => copyWithToast(item.text)}
            className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-3 text-left ring-1 transition ${dark ? 'bg-white/[.06] ring-white/10 hover:bg-white/12' : 'bg-white/85 ring-black/[.06] hover:bg-white'}`}>
            <Copy size={15} className="shrink-0 opacity-60" />
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-medium">{item.text}</span>
              <span className="block text-[11px] opacity-60">{item.label} · click to copy</span>
            </span>
          </button>
        ))}
        {items.length === 0 && <p className="py-6 text-center text-[13px] opacity-60">Clipboard is empty.</p>}
      </div>
      {items.length > 0 && (
        <button onClick={() => setItems([])} className={`mt-3 flex items-center gap-2 rounded-md px-3 py-1.5 text-[12.5px] font-medium ${dark ? 'hover:bg-white/10' : 'hover:bg-black/[.05]'}`}>
          <Trash2 size={14} /> Clear all
        </button>
      )}
    </PanelShell>
  )
}

function AppWindow({ win, dark, accent, onFocus, onClose, onPatch, onSnap, onShake, osMode = 'windows', onShare, children }) {
  const mac = osMode === 'mac'
  const linux = osMode === 'linux'
  const meta = APPS[win.app]
  const dragRef = useRef(null)
  const [snapHover, setSnapHover] = useState(false)
  const snapTimer = useRef(null)
  const snapPointer = useRef({ x: -9999, y: -9999 })
  const flyoutRef = useRef(null)
  useEffect(() => {
    const track = (e) => { snapPointer.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('pointermove', track)
    return () => window.removeEventListener('pointermove', track)
  }, [])
  const openSnap = () => { clearTimeout(snapTimer.current); setSnapHover(true) }
  const closeSnapSoon = () => {
    clearTimeout(snapTimer.current)
    const check = () => {
      const r = flyoutRef.current?.getBoundingClientRect()
      const { x, y } = snapPointer.current
      // Keep open while the pointer is travelling toward / inside the flyout
      // (slow diagonal mouse paths must not lose it).
      if (r && x >= r.left - 90 && x <= r.right + 30 && y >= r.top - 70 && y <= r.bottom + 30) {
        snapTimer.current = setTimeout(check, 500)
        return
      }
      setSnapHover(false)
    }
    snapTimer.current = setTimeout(check, 900)
  }
  if (win.min) return null

  const startDrag = (e) => {
    if (win.max || e.target.closest('button')) return
    onFocus()
    dragRef.current = { dx: e.clientX - win.x, dy: e.clientY - win.y, lastX: e.clientX, dir: 0, reversals: [], shaken: false }
    const move = (ev) => {
      if (!dragRef.current) return
      // Aero shake: rapid horizontal direction reversals
      const d = dragRef.current
      const dx = ev.clientX - d.lastX
      if (Math.abs(dx) > 14) {
        const dir = Math.sign(dx)
        if (d.dir && dir !== d.dir) {
          const nowMs = performance.now()
          d.reversals = [...d.reversals.filter((t) => nowMs - t < 800), nowMs]
          if (d.reversals.length >= 4 && !d.shaken) {
            d.shaken = true
            d.reversals = []
            onShake && onShake()
          }
        }
        d.dir = dir
        d.lastX = ev.clientX
      }
      onPatch({
        x: Math.max(-win.w + 140, Math.min(ev.clientX - dragRef.current.dx, window.innerWidth - 90)),
        y: Math.max(0, Math.min(ev.clientY - dragRef.current.dy, window.innerHeight - 100)),
      })
    }
    const up = (ev) => {
      dragRef.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      const vw = window.innerWidth
      const vh = window.innerHeight - 56
      const quarter = (qx, qy) => onPatch({ x: Math.round(qx * vw), y: Math.round(qy * vh), w: Math.floor(vw / 2), h: Math.floor(vh / 2), max: false })
      if (ev.clientX <= 3 && ev.clientY <= 3) quarter(0, 0)
      else if (ev.clientX >= vw - 3 && ev.clientY <= 3) quarter(0.5, 0)
      else if (ev.clientX <= 3 && ev.clientY >= window.innerHeight - 59) quarter(0, 0.5)
      else if (ev.clientX >= vw - 3 && ev.clientY >= window.innerHeight - 59) quarter(0.5, 0.5)
      else if (ev.clientY <= 3) onPatch({ max: true })
      else if (ev.clientX <= 3) { onPatch({ x: 0, y: 0, w: Math.floor(vw / 2), h: vh, max: false }); onSnap && onSnap({ x: 0, y: 0, w: 0.5, h: 1 }) }
      else if (ev.clientX >= vw - 3) { onPatch({ x: Math.ceil(vw / 2), y: 0, w: Math.floor(vw / 2), h: vh, max: false }); onSnap && onSnap({ x: 0.5, y: 0, w: 0.5, h: 1 }) }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const startResize = (e, edge = 'se') => {
    e.preventDefault()
    e.stopPropagation()
    const start = { x: e.clientX, y: e.clientY, w: win.w, h: win.h }
    const move = (ev) => onPatch({
      w: edge === 's' ? start.w : Math.max(420, Math.min(start.w + ev.clientX - start.x, window.innerWidth - win.x - 8)),
      h: edge === 'e' ? start.h : Math.max(340, Math.min(start.h + ev.clientY - start.y, window.innerHeight - 64 - win.y)),
    })
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const snapZone = (zone) => {
    const vw = window.innerWidth
    const vh = window.innerHeight - 56
    onPatch({
      x: Math.round(zone.x * vw), y: Math.round(zone.y * vh),
      w: Math.round(zone.w * vw), h: Math.round(zone.h * vh), max: false,
    })
    setSnapHover(false)
    onSnap && onSnap(zone)
  }
  const snapLayouts = [
    [{ x: 0, y: 0, w: 0.5, h: 1, label: 'Left half' }, { x: 0.5, y: 0, w: 0.5, h: 1, label: 'Right half' }],
    [{ x: 0, y: 0, w: 0.67, h: 1, label: 'Left two-thirds' }, { x: 0.67, y: 0, w: 0.33, h: 1, label: 'Right third' }],
    [
      { x: 0, y: 0, w: 1 / 3, h: 1, label: 'Left column' },
      { x: 1 / 3, y: 0, w: 1 / 3, h: 1, label: 'Middle column' },
      { x: 2 / 3, y: 0, w: 1 / 3, h: 1, label: 'Right column' },
    ],
    [
      { x: 0, y: 0, w: 0.5, h: 1, label: 'Left half' },
      { x: 0.5, y: 0, w: 0.5, h: 0.5, label: 'Top right' },
      { x: 0.5, y: 0.5, w: 0.5, h: 0.5, label: 'Bottom right' },
    ],
    [
      { x: 0, y: 0, w: 0.5, h: 0.5, label: 'Top left' },
      { x: 0.5, y: 0, w: 0.5, h: 0.5, label: 'Top right' },
      { x: 0, y: 0.5, w: 0.5, h: 0.5, label: 'Bottom left' },
      { x: 0.5, y: 0.5, w: 0.5, h: 0.5, label: 'Bottom right' },
    ],
    [
      { x: 0, y: 0, w: 0.25, h: 1, label: 'Left quarter' },
      { x: 0.25, y: 0, w: 0.5, h: 1, label: 'Center half' },
      { x: 0.75, y: 0, w: 0.25, h: 1, label: 'Right quarter' },
    ],
  ]

  const style = win.max
    ? (mac
      ? { left: 0, top: 28, width: '100%', height: 'calc(100% - 104px)', zIndex: win.z }
      : linux
        ? { left: 0, top: 32, width: '100%', height: 'calc(100% - 32px)', zIndex: win.z }
        : { left: 0, top: 0, width: '100%', height: 'calc(100% - 56px)', zIndex: win.z })
    : { left: win.x, top: mac || linux ? Math.max(36, win.y) : win.y, width: win.w, height: win.h, zIndex: win.z }

  return (
    <section
      className={`app-window anim-win win-shadow absolute flex flex-col overflow-hidden ${win.max && !mac && !linux ? 'rounded-none' : mac || linux ? 'rounded-xl' : 'rounded-lg'} ${dark ? 'mica-dark text-zinc-100' : 'mica-light text-zinc-900'}`}
      style={style}
      onPointerDown={onFocus}
      onClick={(e) => e.stopPropagation()}
    >
      <header
        className={`relative flex h-11 shrink-0 items-center gap-2.5 pl-3.5 ${dark ? 'bg-white/5' : 'bg-white/45'}`}
        onPointerDown={startDrag}
        onDoubleClick={() => onPatch({ max: !win.max })}
      >
        {mac ? (
          <div className="group/lights flex shrink-0 items-center gap-2 pr-1" onPointerDown={(e) => e.stopPropagation()}>
            <button aria-label="Close" title="Close" onClick={onClose} className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#ff5f57] text-[9px] font-bold leading-none text-black/60 shadow-inner ring-1 ring-black/15">
              <span className="opacity-0 transition group-hover/lights:opacity-100">×</span>
            </button>
            <button aria-label="Minimize" title="Minimize" onClick={() => onPatch({ min: true })} className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#febc2e] text-[9px] font-bold leading-none text-black/60 shadow-inner ring-1 ring-black/15">
              <span className="opacity-0 transition group-hover/lights:opacity-100">−</span>
            </button>
            <button aria-label="Maximize" title={win.max ? 'Restore' : 'Zoom'} onClick={() => onPatch({ max: !win.max })} className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#28c840] text-[8px] font-bold leading-none text-black/60 shadow-inner ring-1 ring-black/15">
              <span className="opacity-0 transition group-hover/lights:opacity-100">+</span>
            </button>
          </div>
        ) : (
          <AppGlyph app={win.app} size={20} />
        )}
        <div className={`min-w-0 flex-1 truncate text-[13px] ${mac || linux ? 'text-center font-semibold' : ''}`}>
          <span className="font-medium">{mac && win.app === 'explorer' ? 'Finder' : linux && win.app === 'explorer' ? 'Files' : meta.title}</span>
          {!mac && !linux && <span className="opacity-60"> — {meta.sub}</span>}
        </div>
        {onShare && (
          <button
            aria-label={`Copy deep link for ${meta.title}`} title="Copy deep link to this app"
            onClick={(e) => { e.stopPropagation(); onShare() }}
            onPointerDown={(e) => e.stopPropagation()}
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-md ${dark ? 'hover:bg-white/12' : 'hover:bg-black/8'}`}
          >
            <Share2 size={15} className="opacity-75" />
          </button>
        )}
        {!mac && (
        <div className={`flex ${linux ? 'items-center gap-1.5 pr-2' : 'h-full items-stretch'}`} onPointerDown={(e) => e.stopPropagation()}>
          <button aria-label="Minimize" onClick={() => onPatch({ min: true })} className={`grid place-items-center ${linux ? `h-8 w-8 rounded-full ${dark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/[.07] hover:bg-black/15'}` : `w-12 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/8'}`}`}>
            <Minus size={16} />
          </button>
          <div className="relative" onMouseEnter={openSnap} onMouseLeave={closeSnapSoon}>
            <button aria-label="Maximize" onClick={() => onPatch({ max: !win.max })} className={`grid place-items-center ${linux ? `h-8 w-8 rounded-full ${dark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/[.07] hover:bg-black/15'}` : `h-full w-12 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/8'}`}`}>
              <Square size={13} />
            </button>
            {snapHover && !win.max && (
              <div ref={flyoutRef} className="absolute right-0 top-full z-50 pt-1.5">
              <div className={`panel-shadow anim-fade grid w-[318px] grid-cols-3 gap-x-4 gap-y-3.5 rounded-lg p-4 ${dark ? 'acrylic-dark' : 'acrylic-light'}`}>
                {snapLayouts.map((layout, li) => (
                  <div key={li} className={`relative h-[52px] overflow-hidden rounded-[5px] ring-1 ${dark ? 'ring-white/25' : 'ring-black/25'}`}>
                    {layout.map((zone) => (
                      <button
                        key={zone.label}
                        title={zone.label}
                        aria-label={`Snap ${zone.label}`}
                        onClick={() => snapZone(zone)}
                        className={`absolute border transition-colors ${dark ? 'border-zinc-500/70 bg-zinc-600/60 hover:bg-[var(--accent)]' : 'border-zinc-400/80 bg-zinc-300/80 hover:bg-[var(--accent)]'}`}
                        style={{
                          left: `${zone.x * 100}%`, top: `${zone.y * 100}%`,
                          width: `${zone.w * 100}%`, height: `${zone.h * 100}%`,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              </div>
            )}
          </div>
          <button aria-label="Close" onClick={onClose} className={`grid place-items-center transition hover:bg-[#c42b1c] hover:text-white ${linux ? `h-8 w-8 rounded-full ${dark ? "bg-white/10" : "bg-black/[.07]"}` : "w-12"}`}>
            <X size={17} />
          </button>
        </div>
        )}
      </header>
      <div className="thin-scroll min-h-0 flex-1 overflow-auto">{children}</div>
      {!win.max && (
        <>
          <div onPointerDown={(e) => startResize(e, 'e')} className="absolute bottom-3 right-0 top-11 z-20 w-[6px] cursor-ew-resize" />
          <div onPointerDown={(e) => startResize(e, 's')} className="absolute bottom-0 left-3 right-3 z-20 h-[6px] cursor-ns-resize" />
          <div onPointerDown={(e) => startResize(e, 'se')} className="absolute bottom-0 right-0 z-20 h-5 w-5 cursor-nwse-resize" />
        </>
      )}
    </section>
  )
}

function TaskManagerApp({ dark, windows, closeApp, openApp }) {
  const [selected, setSelected] = useState(null)
  const rows = windows.map((w, i) => ({
    ...w,
    cpu: ((w.app.length * 7 + i * 3) % 9) + 1,
    memory: 90 + ((w.app.length * 53) % 420),
  }))
  return (
    <div className="p-5">
      <SectionTitle sub="Running apps on ShohrabOS. End a task to close its window.">Processes</SectionTitle>
      <div className={`overflow-hidden rounded-lg ring-1 ${dark ? 'ring-white/12' : 'ring-black/10'}`}>
        <div className={`grid grid-cols-[1fr_90px_110px_130px] gap-3 px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide max-[640px]:grid-cols-[1fr_80px_110px] ${dark ? 'bg-white/8' : 'bg-black/[.05]'}`}>
          <span>Name</span><span>CPU</span><span className="max-[640px]:hidden">Memory</span><span>Status</span>
        </div>
        {rows.length === 0 && <p className="px-4 py-8 text-center text-[13px] opacity-60">No apps running.</p>}
        {rows.map((w) => (
          <div
            key={w.app}
            role="button" tabIndex={0}
            onClick={() => setSelected(w.app)}
            onDoubleClick={() => openApp(w.app)}
            className={`grid cursor-pointer grid-cols-[1fr_90px_110px_130px] items-center gap-3 px-4 py-2.5 text-[13px] max-[640px]:grid-cols-[1fr_80px_110px] ${selected === w.app ? (dark ? 'bg-white/12' : 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]') : dark ? 'hover:bg-white/6' : 'hover:bg-black/[.03]'}`}
          >
            <span className="flex min-w-0 items-center gap-3">
              <AppGlyph app={w.app} size={26} />
              <span className="truncate font-medium">{APPS[w.app].title}</span>
            </span>
            <span>{w.cpu}%</span>
            <span className="max-[640px]:hidden">{w.memory} MB</span>
            <span className="opacity-70">{w.min ? 'Minimized' : 'Running'}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          disabled={!selected}
          onClick={() => { closeApp(selected); setSelected(null) }}
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white transition hover:brightness-90 disabled:opacity-40"
        >
          End task
        </button>
        <span className="text-[12.5px] opacity-65">{rows.length} apps · double-click a row to bring it to front</span>
      </div>
    </div>
  )
}

function PanelShell({ dark, className = '', children, anim = 'anim-panel-up' }) {
  return (
    <div
      className={`panel-shadow ${anim} absolute z-[210] rounded-xl ${dark ? 'acrylic-dark' : 'acrylic-light'} ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  )
}

function StartMenu({ dark, openApp, onSearch, onPower, isFullscreen, onFullscreen, onTour, onShortcuts, installPrompt, onInstall, onRecruiter, onMac }) {
  const [view, setView] = useState('pinned')
  const [powerMenu, setPowerMenu] = useState(false)
  const pinned = ['edge', 'explorer', 'store', 'settings', 'about', 'projects', 'vscode', 'terminal', 'copilot', 'mail', 'photos', 'calculator', 'notepad', 'paint', 'clock', 'experience', 'resume', 'recycle', 'minesweeper', 'maps', 'achievements', 'guestbook']
  return (
    <PanelShell dark={dark} className="thin-scroll bottom-[68px] left-1/2 max-h-[calc(100dvh-84px)] w-[min(620px,calc(100vw-16px))] -translate-x-1/2 overflow-y-auto overflow-x-hidden">
      <div className="px-7 pb-2 pt-7 max-[700px]:px-4">
        <button onClick={onSearch} className={`flex w-full items-center gap-2.5 rounded-full px-4 py-2 text-left text-[13px] shadow-sm ring-1 ${dark ? 'bg-zinc-800/80 text-zinc-300 ring-white/15' : 'bg-white/90 text-zinc-500 ring-black/10'}`}>
          <Search size={15} /> Search for apps, projects and settings
        </button>
        <div className="mb-2 mt-6 flex items-center justify-between px-1">
          <span className="text-[13px] font-semibold">{view === 'all' ? 'All apps' : 'Pinned'}</span>
          <button onClick={() => setView(view === 'all' ? 'pinned' : 'all')} className={`flex items-center gap-1 rounded px-2 py-0.5 text-[11px] shadow-sm ring-1 ${dark ? 'bg-white/10 ring-white/10 hover:bg-white/16' : 'bg-white/70 ring-black/5 hover:bg-white'}`}>
            {view === 'all' ? <><ChevronRight size={12} className="rotate-180" /> Back</> : <>All apps <ChevronRight size={12} /></>}
          </button>
        </div>
        {view === 'all' ? (
          <div className="thin-scroll max-h-[380px] space-y-0.5 overflow-y-auto pb-4 pr-1">
            {Object.keys(APPS).sort((a, b) => APPS[a].title.localeCompare(APPS[b].title)).map((app) => (
              <button key={app} onClick={() => openApp(app)} className={`flex w-full items-center gap-3.5 rounded-md px-3 py-2 text-left transition ${dark ? 'hover:bg-white/10' : 'hover:bg-white/70'}`}>
                <AppGlyph app={app} size={30} />
                <span>
                  <span className="block text-[13px] font-medium">{APPS[app].title}</span>
                  <span className="block text-[11px] opacity-60">{APPS[app].sub}</span>
                </span>
              </button>
            ))}
          </div>
        ) : (<>
        <div className="grid grid-cols-6 gap-1 max-[700px]:grid-cols-4">
          {pinned.map((app) => (
            <button key={app} onClick={() => openApp(app)} className={`flex flex-col items-center gap-2 rounded-md px-1 py-3 text-center transition ${dark ? 'hover:bg-white/10' : 'hover:bg-white/70'}`}>
              <AppGlyph app={app} size={38} />
              <span className="w-full truncate text-[11.5px] leading-tight">{app === 'about' ? 'About Me' : APPS[app].title.replace('Microsoft ', '').replace('Visual Studio ', '')}</span>
            </button>
          ))}
        </div>
        </>)}
        <div className="mb-2 mt-5 flex items-center justify-between px-1">
          <span className="text-[13px] font-semibold">Recommended</span>
          <button onClick={() => setView(view === 'more' ? 'pinned' : 'more')} className={`flex items-center gap-1 rounded px-2 py-0.5 text-[11px] shadow-sm ring-1 ${dark ? 'bg-white/10 ring-white/10 hover:bg-white/16' : 'bg-white/70 ring-black/5 hover:bg-white'}`}>
            {view === 'more' ? 'Less' : 'More'} <ChevronRight size={12} className={view === 'more' ? 'rotate-90' : ''} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-4 max-[700px]:grid-cols-1">
          {(view === 'more' ? PROJECTS : PROJECTS.slice(0, 4)).map((p) => (
            <button key={p.name} onClick={() => openApp('projects')} className={`flex items-center gap-3 rounded-md px-2.5 py-2 text-left transition ${dark ? 'hover:bg-white/10' : 'hover:bg-white/70'}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md bg-gradient-to-br ${p.color} text-white shadow`}><Briefcase size={17} /></span>
              <span className="min-w-0">
                <span className="block truncate text-[12.5px] font-medium">{p.name}</span>
                <span className="block text-[11px] opacity-65">{p.tag} · Recently opened</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div data-testid="start-footer" className={`flex flex-wrap items-center gap-x-2 gap-y-1 px-6 py-3 max-[700px]:px-4 ${dark ? 'bg-black/25' : 'bg-black/[.045]'}`}>
        <button onClick={() => openApp('about')} className={`flex min-w-0 flex-1 basis-[150px] items-center gap-2.5 rounded-md px-2 py-1 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
          <img src={shohrabPhoto} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" />
          <span className="truncate text-[13px] font-medium">Md. Shohrab Hossain</span>
        </button>
        <div className="relative ml-auto flex shrink-0 flex-wrap items-center justify-end gap-0.5">
          <button onClick={onTour} title="Take a tour" aria-label="Take a tour"
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-2.5 text-[13px] font-medium ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <Play size={15} /> <span className="hidden">Tour</span>
          </button>
          <button onClick={onRecruiter} title="30-second portfolio" aria-label="30-second portfolio"
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-2.5 text-[13px] font-semibold text-pink-500 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <BadgeCheck size={16} /> <span className="hidden">30s</span>
          </button>
          <button onClick={onMac} title="Switch operating system (Windows / macOS / Linux)" aria-label="Switch operating system"
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-2.5 text-[13px] font-medium ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <Apple size={16} /> <span className="hidden">Switch OS</span>
          </button>
          <button onClick={onShortcuts} title="Keyboard shortcuts (Win + /)" aria-label="Keyboard shortcuts"
            className={`rounded-md px-2.5 py-2.5 text-[15px] font-semibold ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>?</button>
          {installPrompt && (
            <button onClick={onInstall} title="Install ShohrabOS as an app" aria-label="Install app"
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-2.5 text-[13px] font-medium ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
              <DownloadCloud size={16} /> <span className="hidden">Install</span>
            </button>
          )}
          <button
            onClick={onFullscreen}
            title={isFullscreen ? 'Exit full screen (Esc)' : 'Full screen'}
            aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
            className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-[13px] font-medium ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
          >
            {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            <span className="hidden">{isFullscreen ? 'Exit full screen' : 'Full screen'}</span>
          </button>
          <button onClick={() => setPowerMenu(!powerMenu)} title="Power" aria-label="Power" className={`shrink-0 rounded-md p-2.5 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <Power size={18} />
          </button>
          {powerMenu && (
            <div className={`panel-shadow anim-fade fixed bottom-[132px] right-[max(16px,calc(50%-298px))] z-[230] w-[190px] rounded-lg p-1.5 text-[13px] ${dark ? 'acrylic-dark' : 'acrylic-light'}`}>
              {[
                ['Lock', Lock, 'lock'], ['Sleep', Moon, 'sleep'],
                ['Restart', RotateCw, 'restart'], ['Shut down', Power, 'shutdown'],
              ].map(([label, Icon, action]) => (
                <button key={action} onClick={() => onPower(action)} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                  <Icon size={15} className="opacity-80" /> {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </PanelShell>
  )
}

function SearchPanel({ dark, openApp, mac = false }) {
  const [q, setQ] = useState('')
  const results = useMemo(() => {
    const query = q.trim().toLowerCase()
    const apps = Object.entries(APPS).map(([id, a]) => ({ kind: 'app', id, title: a.title, sub: a.sub }))
    const projects = PROJECTS.map((p) => ({ kind: 'project', id: 'projects', title: p.name, sub: p.tag }))
    const all = [...apps, ...projects]
    return query ? all.filter((r) => `${r.title} ${r.sub}`.toLowerCase().includes(query)) : all.slice(0, 7)
  }, [q])
  return (
    <PanelShell dark={dark} anim={mac ? 'anim-fade' : 'anim-panel-up'} className={`${mac ? 'top-[64px]' : 'bottom-[68px]'} left-1/2 w-[min(640px,calc(100vw-16px))] -translate-x-1/2 p-6 max-[700px]:p-4`}>
      <div className={`flex items-center gap-3 rounded-full px-4 py-2.5 ring-2 ring-[var(--accent)] ${dark ? 'bg-zinc-800' : 'bg-white'}`}>
        <Search size={17} className="shrink-0 opacity-70" />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type here to search" className="w-full bg-transparent text-[15px] outline-none placeholder:opacity-60" />
      </div>
      <div className="mt-5 grid grid-cols-[1fr_1.2fr] gap-5 max-[700px]:grid-cols-1">
        <div>
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide opacity-60">{q ? 'Best match' : 'Top apps'}</div>
          {results[0] && (
            <button onClick={() => openApp(results[0].id)} className={`flex w-full flex-col items-start gap-2 rounded-lg p-4 text-left ring-1 ${dark ? 'bg-white/8 ring-white/10 hover:bg-white/12' : 'bg-white/75 ring-black/5 hover:bg-white'}`}>
              <AppGlyph app={results[0].id} size={44} />
              <span className="font-semibold">{results[0].title}</span>
              <span className="text-xs opacity-65">{results[0].sub}</span>
            </button>
          )}
        </div>
        <div>
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide opacity-60">Results</div>
          <div className="space-y-0.5">
            {results.slice(1, 7).map((r, i) => (
              <button key={`${r.title}-${i}`} onClick={() => openApp(r.id)} className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-white/70'}`}>
                <AppGlyph app={r.id} size={28} />
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-medium">{r.title}</span>
                  <span className="block text-[11px] opacity-60">{r.kind === 'app' ? 'App' : 'Project'} · {r.sub}</span>
                </span>
              </button>
            ))}
            {results.length === 0 && <p className="px-2 py-4 text-sm opacity-65">No results for “{q}”</p>}
          </div>
        </div>
      </div>
    </PanelShell>
  )
}

function WidgetsPanel({ dark, now, openApp }) {
  const card = `rounded-xl p-4 ring-1 ${dark ? 'bg-white/8 ring-white/10' : 'bg-white/80 ring-black/5'}`
  return (
    <PanelShell dark={dark} anim="anim-panel-left" className="bottom-[68px] left-3 top-3 w-[min(560px,calc(100vw-24px))] overflow-auto p-6 thin-scroll">
      <div className="text-center">
        <div className="text-[26px] font-semibold">{fmtTime(now)}</div>
        <div className="text-[13px] opacity-70">{fmtLong(now)}</div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
        <button onClick={() => openApp('clock')} className={`${card} bg-gradient-to-br from-sky-400 to-blue-600 text-left text-white`}>
          <div className="flex items-start justify-between"><span className="text-sm font-medium">Dhaka, Bangladesh</span><CloudSun size={30} /></div>
          <div className="mt-3 text-5xl font-light">28°</div>
          <div className="mt-1 text-[13px] text-white/90">Sunny · H 31° L 22°</div>
          <div className="mt-4 flex justify-between text-center text-[11px]">
            {[['Now', '28°'], ['4 PM', '29°'], ['5 PM', '28°'], ['6 PM', '26°'], ['7 PM', '25°']].map(([t, v]) => (
              <span key={t}><span className="block opacity-85">{t}</span><Sun size={15} className="mx-auto my-1" /><b>{v}</b></span>
            ))}
          </div>
        </button>
        <button onClick={() => openApp('about')} className={`${card} text-left`}>
          <div className="flex items-center gap-3">
            <img src={shohrabPhoto} alt="" className="h-12 w-12 rounded-full object-cover" />
            <div><div className="font-semibold leading-tight">Shohrab Hossain</div><div className="text-xs opacity-65">Full-Stack Engineer</div></div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[['9+', 'Years'], ['30+', 'Skills'], ['8', 'Projects']].map(([n, l]) => (
              <span key={l} className={`rounded-lg py-2 ${dark ? 'bg-white/8' : 'bg-black/[.04]'}`}><b className="block">{n}</b><span className="text-[11px] opacity-65">{l}</span></span>
            ))}
          </div>
          <span className="mt-3 flex items-center gap-1 text-[12px] font-medium text-[var(--accent)]">Open profile <ChevronRight size={13} /></span>
        </button>
        <button onClick={() => openApp('projects')} className={`${card} text-left`}>
          <div className="flex items-center gap-2 text-[13px] font-semibold"><Github size={16} /> GitHub · engsiam</div>
          <p className="mt-2 text-[13px] leading-relaxed opacity-80">Open-source Rust desktop tools, AgencyOps API and proof-of-work builds — anyone can download and test.</p>
          <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent)]">See projects <ChevronRight size={13} /></span>
        </button>
        <button onClick={() => openApp('store')} className={`${card} text-left`}>
          <div className="flex items-center gap-2 text-[13px] font-semibold"><Sparkles size={16} className="text-amber-500" /> Available for work</div>
          <p className="mt-2 text-[13px] leading-relaxed opacity-80">Custom websites and web apps from $499 — built to grow revenue, not just to look good.</p>
          <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent)]">View services <ChevronRight size={13} /></span>
        </button>
      </div>
      <div className="mt-5 text-[13px] font-semibold">Top stories</div>
      <div className="mt-2 space-y-2">
        {PROJECTS.slice(0, 3).map((p) => (
          <button key={p.name} onClick={() => openApp('projects')} className={`${card} flex w-full items-center gap-3.5 text-left`}>
            <span className={`grid h-12 w-16 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${p.color} text-white`}><Briefcase size={20} /></span>
            <span className="min-w-0">
              <span className="block truncate text-[13.5px] font-semibold">{p.name}</span>
              <span className="line-clamp-2 block text-[12px] leading-snug opacity-70">{p.desc}</span>
            </span>
          </button>
        ))}
      </div>
    </PanelShell>
  )
}

function QuickSettings({ dark, brightness, setBrightness, theme, setTheme, openApp, quickState, setQuickState }) {
  const toggles = quickState
  const setToggles = (updater) => setQuickState((prev) => (typeof updater === 'function' ? updater(prev) : updater))
  const tile = (key, label, Icon) => (
    <div key={key} className="text-center">
      <button
        aria-label={label} aria-pressed={!!toggles[key]} title={label}
        onClick={() => setToggles((t) => ({ ...t, [key]: !t[key] }))}
        className={`grid h-[52px] w-full place-items-center rounded-md transition ${toggles[key] ? 'bg-[var(--accent)] text-white shadow' : dark ? 'bg-white/12 hover:bg-white/18' : 'bg-white/85 ring-1 ring-black/5 hover:bg-white'}`}
      >
        <Icon size={20} />
      </button>
      <div className="mt-1.5 text-[11.5px]">{label}</div>
    </div>
  )
  return (
    <PanelShell dark={dark} anim="anim-panel-right" className="bottom-[68px] right-3 w-[min(360px,calc(100vw-24px))] p-5">
      <div className="grid grid-cols-3 gap-x-3 gap-y-4">
        {tile('wifi', 'Wi-Fi', Wifi)}
        {tile('bluetooth', 'Bluetooth', Bluetooth)}
        {tile('airplane', 'Airplane mode', Plane)}
        <div className="text-center">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className={`grid h-[52px] w-full place-items-center rounded-md transition ${theme === 'dark' ? 'bg-[var(--accent)] text-white shadow' : dark ? 'bg-white/12' : 'bg-white/85 ring-1 ring-black/5 hover:bg-white'}`}>
            <Moon size={20} />
          </button>
          <div className="mt-1.5 text-[11.5px]">Dark theme</div>
        </div>
        {tile('focus', 'Focus', Bell)}
        {tile('nightLight', 'Night light', Sunset)}
        {tile('sound', 'Sound', toggles.sound ? Volume2 : VolumeX)}
        <div className="text-center">
          <button aria-label="All settings" onClick={() => openApp('settings')} className={`grid h-[52px] w-full place-items-center rounded-md transition ${dark ? 'bg-white/12 hover:bg-white/18' : 'bg-white/85 ring-1 ring-black/5 hover:bg-white'}`}>
            <Settings size={20} />
          </button>
          <div className="mt-1.5 text-[11.5px]">All settings</div>
        </div>
      </div>
      <div className="mt-6 space-y-5 px-1">
        <label className="flex items-center gap-3.5">
          <Sun size={19} className="shrink-0 opacity-80" />
          <input type="range" min="45" max="100" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full" aria-label="Brightness" />
        </label>
        <label className="flex items-center gap-3.5">
          <Volume2 size={19} className="shrink-0 opacity-80" />
          <input type="range" min="0" max="100" value={quickState.volume} onChange={(e) => setQuickState((prev) => ({ ...prev, volume: Number(e.target.value) }))} className="w-full" aria-label="Volume" />
        </label>
      </div>
      <div className={`mt-6 flex items-center justify-between border-t pt-4 ${dark ? 'border-white/12' : 'border-black/10'}`}>
        <span className="flex items-center gap-2 text-[13px]"><BatteryMedium size={20} /> 86%</span>
        <button onClick={() => openApp('settings')} className={`rounded-md p-2 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`} title="Settings"><Settings size={17} /></button>
      </div>
    </PanelShell>
  )
}

function CalendarPanel({ dark, now, openApp }) {
  const [viewDate, setViewDate] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1))
  const [selectedDay, setSelectedDay] = useState(now.getDate())
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth()
  const first = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  return (
    <PanelShell dark={dark} anim="anim-panel-right" className="bottom-[68px] right-3 max-h-[calc(100dvh-84px)] w-[min(360px,calc(100vw-24px))] overflow-auto p-5 thin-scroll">
      <div className="text-[15px] font-semibold">{fmtLong(now)}</div>
      <div className="mt-4 space-y-2">
        {[
          { app: 'mail', title: 'Available for new projects', body: 'Websites and web apps from $499. Tap to start a conversation.' },
          { app: 'projects', title: 'New work added', body: 'BoltArc, CaptionForge and Kodmora are now in Projects.' },
        ].map((n) => (
          <button key={n.title} onClick={() => openApp(n.app)} className={`flex w-full gap-3 rounded-lg p-3.5 text-left ring-1 ${dark ? 'bg-white/8 ring-white/10 hover:bg-white/12' : 'bg-white/85 ring-black/5 hover:bg-white'}`}>
            <AppGlyph app={n.app} size={34} />
            <span>
              <span className="block text-[13px] font-semibold">{n.title}</span>
              <span className="mt-0.5 block text-[12px] leading-snug opacity-70">{n.body}</span>
            </span>
          </button>
        ))}
      </div>
      <div className={`mt-5 rounded-lg p-4 ring-1 ${dark ? 'bg-white/8 ring-white/10' : 'bg-white/85 ring-black/5'}`}>
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold">{viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          <span className="flex gap-1">
            <button aria-label="Previous month" onClick={() => setViewDate(new Date(year, month - 1, 1))} className={`rounded-md p-1.5 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><ChevronDown size={16} className="rotate-180" /></button>
            <button aria-label="Next month" onClick={() => setViewDate(new Date(year, month + 1, 1))} className={`rounded-md p-1.5 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><ChevronDown size={16} /></button>
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] opacity-60">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} className="py-1">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[12.5px]">
          {cells.map((d, i) => (
            d ? (
              <button key={i} onClick={() => setSelectedDay(d)} className={`grid aspect-square place-items-center rounded-full ${isCurrentMonth && d === now.getDate() ? 'bg-[var(--accent)] font-semibold text-white' : d === selectedDay ? (dark ? 'bg-white/18 font-medium' : 'bg-black/10 font-medium') : dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                {d}
              </button>
            ) : <span key={i} />
            ))}
        </div>
      </div>
    </PanelShell>
  )
}

function SectionTitle({ children, sub }) {
  return (
    <div className="mb-4">
      <h2 className="text-[22px] font-semibold tracking-tight">{children}</h2>
      {sub && <p className="mt-0.5 text-[13px] opacity-65">{sub}</p>}
    </div>
  )
}

function Card({ dark, className = '', children, onClick }) {
  const cls = `rounded-lg ring-1 ${dark ? 'bg-white/[.06] ring-white/10' : 'bg-white ring-black/[.06] shadow-sm'} ${className}`
  if (onClick) return <button onClick={onClick} className={`${cls} text-left transition hover:-translate-y-0.5 hover:shadow-md`}>{children}</button>
  return <div className={cls}>{children}</div>
}

function PrimaryBtn({ children, onClick, href }) {
  const cls = 'inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white shadow-sm transition hover:brightness-90'
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>
  return <button onClick={onClick} className={cls}>{children}</button>
}
function GhostBtn({ dark, children, onClick, href }) {
  const cls = `inline-flex items-center gap-2 rounded-md px-4 py-2 text-[13px] font-medium ring-1 transition ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>
  return <button onClick={onClick} className={cls}>{children}</button>
}

function AppContent({ app, payload, dark, accent, openApp, windowsList, closeApp, theme, themePref, setThemePref, systemDark, wallpaper, setWallpaper, setAccent, lockWallpaper, setLockWallpaper, closeSelf, onBsod, onFullscreen, onTour, copyWithToast, osMode, setOsMode, onRecruiter, achievements }) {
  switch (app) {
    case 'about': return <AboutApp dark={dark} openApp={openApp} copyWithToast={copyWithToast} />
    case 'explorer': return <ExplorerApp dark={dark} openApp={openApp} />
    case 'projects': return <ProjectsApp dark={dark} />
    case 'vscode': return <VscodeApp dark={dark} openApp={openApp} />
    case 'experience': return <ExperienceApp dark={dark} />
    case 'edge': return <EdgeApp dark={dark} openApp={openApp} />
    case 'terminal': return <TerminalApp openApp={openApp} setThemePref={setThemePref} setWallpaper={setWallpaper} closeSelf={closeSelf} payload={payload} onBsod={onBsod} onFullscreen={onFullscreen} onTour={onTour} setOsMode={setOsMode} onRecruiter={onRecruiter} />
    case 'store': return <StoreApp dark={dark} openApp={openApp} payload={payload} />
    case 'mail': return <MailApp dark={dark} openApp={openApp} payload={payload} />
    case 'resume': return <ResumeApp dark={dark} />
    case 'settings': return <SettingsApp dark={dark} payload={payload} openApp={openApp} theme={theme} themePref={themePref} setThemePref={setThemePref} systemDark={systemDark} wallpaper={wallpaper} setWallpaper={setWallpaper} accent={accent} setAccent={setAccent} lockWallpaper={lockWallpaper} setLockWallpaper={setLockWallpaper} osMode={osMode} setOsMode={setOsMode} onRecruiter={onRecruiter} />
    case 'recycle': return <RecycleApp dark={dark} openApp={openApp} />
    case 'copilot': return <CopilotApp dark={dark} openApp={openApp} payload={payload} />
    case 'calculator': return <CalculatorApp dark={dark} />
    case 'notepad': return <NotepadApp dark={dark} />
    case 'paint': return <PaintApp dark={dark} />
    case 'photos': return <PhotosApp dark={dark} />
    case 'clock': return <ClockApp dark={dark} />
    case 'taskmgr': return <TaskManagerApp dark={dark} windows={windowsList} closeApp={closeApp} openApp={openApp} />
    case 'minesweeper': return <MinesweeperApp dark={dark} />
    case 'maps': return <MapsApp dark={dark} />
    case 'achievements': return <AchievementsApp dark={dark} achievements={achievements} openApp={openApp} />
    case 'guestbook': return <GuestbookApp dark={dark} />
    default: return null
  }
}

function AboutApp({ dark, openApp, copyWithToast }) {
  const dynContent = useContent()
  const [gh, setGh] = useState(null)
  useEffect(() => {
    let alive = true
    fetch('https://api.github.com/users/engsiam')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('gh'))))
      .then((d) => { if (alive) setGh(d) })
      .catch(() => { /* offline fallback below */ })
    return () => { alive = false }
  }, [])
  return (
    <div className="p-6 max-[700px]:p-4">
      <div className="flex flex-wrap items-center gap-5">
        <img src={shohrabPhoto} alt="Md. Shohrab Hossain" className="h-28 w-28 rounded-2xl object-cover shadow-lg ring-1 ring-black/10" />
        <div className="min-w-[240px] flex-1">
          <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-wider text-[var(--accent)]"><span className={`h-2 w-2 rounded-full ${dynContent.availability === 'available' ? 'bg-emerald-500' : 'bg-amber-500'}`} /> {dynContent.availability === 'available' ? 'Available for work' : 'Currently booked'}</div>
          <div className="mt-2"><AvailabilityBadge dark={dark} /></div>
          <h1 className="mt-1 text-[30px] font-semibold leading-tight tracking-tight">Md. Shohrab Hossain</h1>
          <p className="text-[15px] opacity-75">Full-Stack Engineer · INFINISOFT TECHNOLOGY</p>
          <p className="mt-1 flex items-center gap-1.5 text-[13px] opacity-65"><MapPin size={14} /> Bangladesh · Working worldwide, remote</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <PrimaryBtn onClick={() => openApp('projects')}>View projects <ArrowRight size={15} /></PrimaryBtn>
            <GhostBtn dark={dark} href={LINKS.linkedin}><Linkedin size={15} /> LinkedIn</GhostBtn>
            <GhostBtn dark={dark} href={LINKS.github}><Github size={15} /> GitHub</GhostBtn>
            <GhostBtn dark={dark} onClick={() => copyWithToast && copyWithToast(deepLink('about'), 'Deep link copied')}><Share2 size={15} /> Share</GhostBtn>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-[14.5px] leading-relaxed opacity-85">
        I build custom software, websites and apps that solve a real business problem and grow revenue —
        premium design, honest numbers, no feature-list selling. From e-commerce and AI booking agents
        to offline Windows tools in Rust, I ship the whole product: design, code, deployment and support.
      </p>

      <div className="mt-6 grid grid-cols-4 gap-3 max-[700px]:grid-cols-2">
        {[['9+', 'Years building software'], ['30+', 'Skills across the stack'], ['8', 'Featured projects'], ['$499', 'Projects start from']].map(([n, l]) => (
          <Card key={l} dark={dark} className="p-4">
            <div className="text-[26px] font-semibold text-[var(--accent)]">{n}</div>
            <div className="mt-0.5 text-[12px] leading-snug opacity-65">{l}</div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[1fr_auto] gap-3 max-[640px]:grid-cols-1">
        <Card dark={dark} className="p-5">
          <div className="flex items-center gap-2 text-[14px] font-semibold"><Github size={17} /> GitHub · engsiam {gh ? <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-600">live</span> : null}</div>
          {gh ? (
            <div className="mt-3 flex flex-wrap gap-6">
              <span><b className="block text-[24px] text-[var(--accent)]">{gh.public_repos}</b><span className="text-[12px] opacity-65">Public repos</span></span>
              <span><b className="block text-[24px] text-[var(--accent)]">{gh.followers}</b><span className="text-[12px] opacity-65">Followers</span></span>
              <span><b className="block text-[24px] text-[var(--accent)]">{gh.following}</b><span className="text-[12px] opacity-65">Following</span></span>
            </div>
          ) : (
            <p className="mt-2 text-[13px] leading-relaxed opacity-75">Open-source Rust tools, AgencyOps API and proof-of-work builds at github.com/engsiam — live stats load when online.</p>
          )}
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--accent)]">Open GitHub profile <ExternalLink size={13} /></a>
        </Card>
        <Card dark={dark} className="flex flex-col items-center p-4">
          <img src={qrShohrabos} alt="QR code for shohrabos.netlify.app" width="148" height="148" className="rounded-lg bg-white p-1 ring-1 ring-black/10" />
          <span className="mt-2 flex items-center gap-1.5 text-[11.5px] opacity-65"><QrCode size={13} /> Scan to open this desktop</span>
        </Card>
      </div>

      <h3 className="mb-3 mt-7 text-[15px] font-semibold">Device specifications</h3>
      <Card dark={dark} className="overflow-hidden">
        {[
          ['Device name', 'SHOHRAB-PC'],
          ['Processor', 'Full-Stack Engineer — Next.js · React · Node.js · Rust'],
          ['Installed RAM', '9+ years of shipping real products'],
          ['System type', 'Web apps, e-commerce, AI automation, desktop tools'],
          ['Edition', 'Portfolio OS — Windows 11 experience'],
          ['Organisation', 'INFINISOFT TECHNOLOGY · infinisoftech.com'],
        ].map(([k, v], i) => (
          <div key={k} className={`grid grid-cols-[190px_1fr] gap-4 px-5 py-3 text-[13.5px] max-[700px]:grid-cols-1 max-[700px]:gap-0.5 ${i % 2 ? (dark ? 'bg-white/[.03]' : 'bg-black/[.025]') : ''}`}>
            <span className="opacity-60">{k}</span><span className="font-medium">{v}</span>
          </div>
        ))}
      </Card>

      <div className="mt-5 flex flex-wrap gap-2">
        {['Next.js', 'React', 'Node.js', 'TypeScript', 'Laravel', 'Rust', 'Shopify', 'PostgreSQL', 'MongoDB', 'AI Automation'].map((s) => (
          <button key={s} onClick={() => openApp('vscode')} title={`See ${s} in VS Code`} className={`rounded-full px-3 py-1 text-[12px] font-medium ring-1 transition hover:ring-[var(--accent)] ${dark ? 'bg-white/8 ring-white/12' : 'bg-white ring-black/8 shadow-sm'}`}>{s}</button>
        ))}
      </div>
    </div>
  )
}

function ExplorerApp({ dark, openApp }) {
  const [folder, setFolder] = useState('Projects')
  const [history, setHistory] = useState(['Projects'])
  const [histIdx, setHistIdx] = useState(0)
  const [query, setQuery] = useState('')
  const [items, setItems] = useState(() => PROJECTS.map((p, i) => ({ id: `p${i}`, name: p.name, tag: p.tag, kind: 'project', project: p })))
  const [selected, setSelected] = useState(null)
  const [clipboard, setClipboard] = useState(null)
  const [view, setView] = useState('grid')
  const [details, setDetails] = useState(false)
  const [sortAsc, setSortAsc] = useState(true)
  const [renaming, setRenaming] = useState(null)
  const [renameValue, setRenameValue] = useState('')
  const [status, setStatus] = useState('')
  const [spinning, setSpinning] = useState(false)

  const navigate = (next) => {
    setFolder(next)
    setSelected(null)
    setHistory((h) => [...h.slice(0, histIdx + 1), next])
    setHistIdx((i) => i + 1)
  }
  const goBack = () => { if (histIdx > 0) { setHistIdx(histIdx - 1); setFolder(history[histIdx - 1]) } }
  const goForward = () => { if (histIdx < history.length - 1) { setHistIdx(histIdx + 1); setFolder(history[histIdx + 1]) } }
  const refresh = () => { setSpinning(true); setStatus('Refreshed'); setTimeout(() => setSpinning(false), 600) }

  const visibleItems = useMemo(() => {
    let list = folder === 'Projects' || folder === 'Home' ? items : []
    if (query.trim()) list = list.filter((i) => i.name.toLowerCase().includes(query.trim().toLowerCase()))
    return [...list].sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)))
  }, [items, folder, query, sortAsc])
  const selectedItem = items.find((i) => i.id === selected)

  const newFolder = () => {
    const base = 'New folder'
    let name = base
    let n = 2
    while (items.some((i) => i.name === name)) name = `${base} (${n++})`
    const item = { id: `f${Date.now()}`, name, tag: 'Folder', kind: 'folder' }
    setItems((prev) => [...prev, item])
    setSelected(item.id)
    setStatus(`Created "${name}"`)
    if (folder !== 'Projects' && folder !== 'Home') navigate('Projects')
  }
  const doDelete = () => {
    if (!selectedItem) return
    setItems((prev) => prev.filter((i) => i.id !== selectedItem.id))
    setStatus(`"${selectedItem.name}" moved to Recycle Bin`)
    setSelected(null)
  }
  const doPaste = () => {
    if (!clipboard) return
    if (clipboard.mode === 'copy') {
      const copy = { ...clipboard.item, id: `c${Date.now()}`, name: `${clipboard.item.name} - Copy` }
      setItems((prev) => [...prev, copy])
      setSelected(copy.id)
      setStatus(`Pasted "${copy.name}"`)
    } else {
      setStatus(`Moved "${clipboard.item.name}" here`)
      setClipboard(null)
    }
  }
  const doShare = async () => {
    if (window.__shohrabCopy) await window.__shohrabCopy(window.location.href, 'Link copied')
    setStatus(selectedItem ? `Link to "${selectedItem.name}" copied` : 'Portfolio link copied')
  }
  const commitRename = () => {
    if (!renaming || !renameValue.trim()) { setRenaming(null); return }
    setItems((prev) => prev.map((i) => (i.id === renaming ? { ...i, name: renameValue.trim() } : i)))
    setStatus(`Renamed to "${renameValue.trim()}"`)
    setRenaming(null)
  }

  const side = [
    { label: 'Home', icon: Home }, { label: 'Projects', icon: Briefcase }, { label: 'Documents', icon: FileText },
    { label: 'Pictures', icon: Eye }, { label: 'Downloads', icon: Download },
  ]
  const cmdBtn = `flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 disabled:opacity-35 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/[.05]'}`
  const iconBtn = `shrink-0 rounded-md p-2 disabled:opacity-35 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/[.05]'}`

  return (
    <div className="flex h-full min-h-[420px]">
      <aside className={`w-[210px] shrink-0 border-r p-3 max-[700px]:hidden ${dark ? 'border-white/10 bg-white/[.03]' : 'border-black/[.07] bg-black/[.02]'}`}>
        <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider opacity-50">Quick access</div>
        {side.map(({ label, icon: Icon }) => (
          <button key={label} onClick={() => navigate(label)} className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-[13px] ${folder === label ? (dark ? 'bg-white/12 font-medium' : 'bg-black/[.07] font-medium') : dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}>
            <Icon size={17} className="text-[var(--accent)]" /> {label}
          </button>
        ))}
        <div className="mt-5 px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider opacity-50">This PC</div>
        {[['Local Disk (C:)', HardDrive], ['Portfolio (D:)', Folder]].map(([label, Icon]) => (
          <button key={label} onClick={() => navigate('Projects')} className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-[13px] ${dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}>
            <Icon size={17} className="opacity-70" /> {label}
          </button>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className={`flex items-center gap-1 border-b px-3 py-2 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
          <button aria-label="Back" onClick={goBack} disabled={histIdx === 0} className={iconBtn}><ArrowLeft size={16} /></button>
          <button aria-label="Forward" onClick={goForward} disabled={histIdx >= history.length - 1} className={iconBtn}><ArrowRight size={16} /></button>
          <button aria-label="Refresh" onClick={refresh} className={iconBtn}><RotateCw size={15} className={spinning ? 'spinner-ring' : ''} /></button>
          <div className={`ml-1 flex min-w-0 flex-1 items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] ring-1 ${dark ? 'bg-white/8 ring-white/10' : 'bg-white ring-black/[.07]'}`}>
            <Home size={14} className="shrink-0 opacity-60" /> <span className="hidden sm:inline">This PC</span> <ChevronRight size={13} className="shrink-0 opacity-50" /> <b className="truncate">{folder}</b>
          </div>
          <div className={`hidden items-center gap-2 rounded-md px-3 py-1.5 text-[12.5px] ring-1 md:flex ${dark ? 'bg-white/8 ring-white/10' : 'bg-white ring-black/[.07]'}`}>
            <Search size={13} className="opacity-60" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${folder}`} className="w-32 bg-transparent outline-none placeholder:opacity-55" />
          </div>
        </div>
        <div className={`flex items-center gap-1 overflow-x-auto border-b px-3 py-1.5 text-[12.5px] ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
          <button onClick={newFolder} className={`${cmdBtn} font-medium`}>
            <span className="grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-[var(--accent)] text-[13px] font-bold leading-none text-[var(--accent)]">+</span> New
          </button>
          <span className={`mx-1 h-5 w-px shrink-0 ${dark ? 'bg-white/15' : 'bg-black/10'}`} />
          <button title="Cut" aria-label="Cut" disabled={!selectedItem} onClick={() => { setClipboard({ item: selectedItem, mode: 'cut' }); setStatus(`Cut "${selectedItem.name}"`) }} className={iconBtn}><Scissors size={16} className="opacity-80" /></button>
          <button title="Copy" aria-label="Copy" disabled={!selectedItem} onClick={() => { setClipboard({ item: selectedItem, mode: 'copy' }); setStatus(`Copied "${selectedItem.name}"`) }} className={iconBtn}><Copy size={16} className="opacity-80" /></button>
          <button title="Paste" aria-label="Paste" disabled={!clipboard} onClick={doPaste} className={iconBtn}><Clipboard size={16} className="opacity-80" /></button>
          <button title="Rename" aria-label="Rename" disabled={!selectedItem} onClick={() => { setRenaming(selectedItem.id); setRenameValue(selectedItem.name) }} className={iconBtn}><Pencil size={16} className="opacity-80" /></button>
          <button title="Share" aria-label="Share" onClick={doShare} className={iconBtn}><Share2 size={16} className="opacity-80" /></button>
          <button title="Delete" aria-label="Delete" disabled={!selectedItem} onClick={doDelete} className={iconBtn}><Trash2 size={16} className="opacity-80" /></button>
          <span className={`mx-1 h-5 w-px shrink-0 ${dark ? 'bg-white/15' : 'bg-black/10'}`} />
          <button onClick={() => { setSortAsc(!sortAsc); setStatus(sortAsc ? 'Sorted Z to A' : 'Sorted A to Z') }} className={cmdBtn}><ArrowUpDown size={15} className="opacity-80" /> Sort</button>
          <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')} className={cmdBtn}><LayoutGrid size={15} className="opacity-80" /> {view === 'grid' ? 'List view' : 'Grid view'}</button>
          <button onClick={() => setDetails(!details)} className={`${cmdBtn} ml-auto ${details ? 'bg-[var(--accent)]/15 font-medium text-[var(--accent)]' : ''}`}><List size={15} className="opacity-80" /> Details</button>
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="thin-scroll min-w-0 flex-1 overflow-auto p-5">
            {folder === 'Documents' ? (
              <div className="grid grid-cols-4 gap-2 max-[700px]:grid-cols-3">
                {[['Resume.pdf', 'resume'], ['About Me', 'about'], ['Experience', 'experience'], ['Contact', 'mail']].map(([label, app]) => (
                  <button key={label} onDoubleClick={() => openApp(app)} onClick={() => window.innerWidth < 700 && openApp(app)} className={`flex flex-col items-center gap-2 rounded-md px-2 py-4 ${dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}>
                    <AppGlyph app={app} size={46} /><span className="text-center text-[12px] leading-tight">{label}</span>
                  </button>
                ))}
              </div>
            ) : folder === 'Pictures' ? (
              <button onDoubleClick={() => openApp('photos')} onClick={() => window.innerWidth < 700 && openApp('photos')} className="flex flex-col items-center gap-3 py-4">
                <img src={shohrabPhoto} alt="Shohrab" className="w-64 rounded-lg shadow-lg" />
                <span className="text-[13px] opacity-70">shohrab-profile.jpg — double-click to open Photos</span>
              </button>
            ) : folder === 'Downloads' ? (
              <div className="grid grid-cols-4 gap-2 max-[700px]:grid-cols-3">
                <button onDoubleClick={() => openApp('resume')} onClick={() => window.innerWidth < 700 && openApp('resume')} className={`flex flex-col items-center gap-2 rounded-md px-2 py-4 ${dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}>
                  <AppGlyph app="resume" size={46} /><span className="text-center text-[12px] leading-tight">Resume.pdf</span>
                </button>
              </div>
            ) : visibleItems.length === 0 ? (
              <div className="flex flex-col items-center py-14 text-center">
                <FolderIcon size={72} />
                <p className="mt-4 text-[14px] font-medium">This folder is empty</p>
                <p className="mt-1 text-[12.5px] opacity-60">Use New in the command bar to create a folder.</p>
              </div>
            ) : (
              <>
                <div className="mb-3 text-[12px] font-medium opacity-55">{visibleItems.length} items · Click to select, double-click to open</div>
                {view === 'grid' ? (
                  <div className="grid grid-cols-4 gap-2 max-[900px]:grid-cols-3 max-[560px]:grid-cols-2">
                    {visibleItems.map((item) => (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelected(item.id)}
                        onDoubleClick={() => openApp('projects')}
                        className={`flex cursor-pointer flex-col items-center gap-2 rounded-md px-2 py-4 text-center ${selected === item.id ? (dark ? 'bg-white/14 ring-1 ring-white/25' : 'bg-[var(--accent)]/12 ring-1 ring-[var(--accent)]/40') : dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}
                      >
                        <FolderIcon size={58} />
                        {renaming === item.id ? (
                          <input
                            autoFocus value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onBlur={commitRename}
                            onKeyDown={(e) => { if (e.key === 'Enter') commitRename(); if (e.key === 'Escape') setRenaming(null) }}
                            onClick={(e) => e.stopPropagation()}
                            className={`w-full rounded px-1.5 py-0.5 text-center text-[12px] outline-none ring-2 ring-[var(--accent)] ${dark ? 'bg-zinc-800' : 'bg-white'}`}
                          />
                        ) : (
                          <span className="text-[12px] font-medium leading-tight">{item.name}</span>
                        )}
                        <span className="text-[11px] opacity-55">{item.tag}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-0.5">
                    <div className={`grid grid-cols-[1fr_150px_110px] gap-3 px-3 py-1.5 text-[11.5px] font-medium uppercase tracking-wide opacity-55 max-[640px]:grid-cols-[1fr_100px]`}>
                      <span>Name</span><span className="max-[640px]:hidden">Type</span><span>Size</span>
                    </div>
                    {visibleItems.map((item) => (
                      <div
                        key={item.id} role="button" tabIndex={0}
                        onClick={() => setSelected(item.id)}
                        onDoubleClick={() => openApp('projects')}
                        className={`grid cursor-pointer grid-cols-[1fr_150px_110px] items-center gap-3 rounded-md px-3 py-2 text-[13px] max-[640px]:grid-cols-[1fr_100px] ${selected === item.id ? (dark ? 'bg-white/14' : 'bg-[var(--accent)]/12') : dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}
                      >
                        <span className="flex min-w-0 items-center gap-3"><FolderIcon size={28} /><span className="truncate font-medium">{item.name}</span></span>
                        <span className="opacity-65 max-[640px]:hidden">{item.tag}</span>
                        <span className="opacity-65">{item.kind === 'folder' ? '—' : '1.2 MB'}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
          {details && (
            <aside className={`w-[230px] shrink-0 border-l p-4 max-[820px]:hidden ${dark ? 'border-white/10 bg-white/[.03]' : 'border-black/[.07] bg-black/[.02]'}`}>
              {selectedItem ? (
                <>
                  <FolderIcon size={72} />
                  <div className="mt-3 break-words text-[15px] font-semibold leading-snug">{selectedItem.name}</div>
                  <div className="mt-1 text-[12px] opacity-60">{selectedItem.tag}</div>
                  {selectedItem.project && (
                    <>
                      <p className="mt-3 text-[12.5px] leading-relaxed opacity-80">{selectedItem.project.desc}</p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {selectedItem.project.tech.map((t) => <span key={t} className="rounded-full bg-[var(--accent)]/12 px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">{t}</span>)}
                      </div>
                    </>
                  )}
                  <button onClick={() => openApp('projects')} className="mt-4 rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:brightness-90">Open project</button>
                </>
              ) : (
                <p className="text-[12.5px] leading-relaxed opacity-60">Select an item to see its details here.</p>
              )}
            </aside>
          )}
        </div>
        <div className={`flex items-center gap-4 border-t px-4 py-1.5 text-[11.5px] opacity-75 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
          <span>{visibleItems.length} items</span>
          {selectedItem && <span>1 item selected</span>}
          {status && <span className="truncate font-medium text-[var(--accent)]">{status}</span>}
        </div>
      </div>
    </div>
  )
}

function ProjectsApp({ dark }) {
  const [selected, setSelected] = useState(PROJECTS[0])
  return (
    <div className="p-6 max-[700px]:p-4">
      <SectionTitle sub="Real products, real outcomes — select a project to inspect it.">Selected work</SectionTitle>
      <div className="grid grid-cols-[1.15fr_1fr] gap-5 max-[820px]:grid-cols-1">
        <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
          {PROJECTS.map((p) => (
            <Card key={p.name} dark={dark} onClick={() => setSelected(p)} className={`overflow-hidden ${selected.name === p.name ? 'ring-2 ring-[var(--accent)]' : ''}`}>
              <div className={`flex h-[86px] items-end bg-gradient-to-br ${p.color} p-3.5`}>
                <span className="rounded bg-black/25 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">{p.tag}</span>
              </div>
              <div className="p-3.5">
                <div className="text-[14px] font-semibold leading-tight">{p.name}</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {p.tech.map((t) => <span key={t} className={`rounded px-1.5 py-0.5 text-[10.5px] ${dark ? 'bg-white/10' : 'bg-black/[.05]'}`}>{t}</span>)}
                </div>
              </div>
            </Card>
          ))}
        </div>
        <Card dark={dark} className="h-fit overflow-hidden lg:sticky lg:top-0">
          <div className={`bg-gradient-to-br ${selected.color} p-6 text-white`}>
            <div className="text-[12px] font-medium uppercase tracking-wider text-white/85">{selected.tag}</div>
            <div className="mt-1 text-[24px] font-semibold leading-tight">{selected.name}</div>
          </div>
          <div className="p-5">
            <p className="text-[14px] leading-relaxed opacity-85">{selected.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {selected.tech.map((t) => <span key={t} className="rounded-full bg-[var(--accent)]/12 px-2.5 py-1 text-[11.5px] font-medium text-[var(--accent)]">{t}</span>)}
            </div>
            {selected.link && (
              <a href={selected.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white hover:brightness-90">
                Visit live <ExternalLink size={14} />
              </a>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

function VscodeApp({ dark, openApp }) {
  const [file, setFile] = useState('skills.ts')
  const [activity, setActivity] = useState('explorer')
  const [codeQuery, setCodeQuery] = useState('')
  const [openGroups, setOpenGroups] = useState(() => new Set(SKILLS.map((s) => s.group)))
  const [installed, setInstalled] = useState(() => new Set(['Tailwind CSS IntelliSense']))
  const files = ['skills.ts', 'about.ts', 'services.ts']
  const code = {
    'skills.ts': [
      ['// Md. Shohrab Hossain — skills', 'comment'],
      ['export const engineer = {', 'plain'],
      ['  name: "Md. Shohrab Hossain",', 'str'],
      ['  role: "Full-Stack Engineer",', 'str'],
      ['  company: "INFINISOFT TECHNOLOGY",', 'str'],
      ['  frontend: ["Next.js", "React", "TypeScript", "Tailwind"],', 'str'],
      ['  backend: ["Node.js", "Laravel", "Rust", "REST APIs"],', 'str'],
      ['  database: ["PostgreSQL", "MongoDB", "Supabase"],', 'str'],
      ['  commerce: ["Shopify", "SEO", "AI Automation"],', 'str'],
      ['  principle: "Sell the outcome, not the feature list",', 'str'],
      ['}', 'plain'],
    ],
    'about.ts': [
      ['// About', 'comment'],
      ['export const about = {', 'plain'],
      ['  location: "Bangladesh · remote worldwide",', 'str'],
      ['  experience: "9+ years shipping software",', 'str'],
      ['  focus: "Revenue-growing websites & web apps",', 'str'],
      ['  available: true,', 'str'],
      ['}', 'plain'],
    ],
    'services.ts': [
      ['// Services', 'comment'],
      ['export const services = [', 'plain'],
      ['  { name: "Business website", from: 499 },', 'str'],
      ['  { name: "Custom web app", from: 999 },', 'str'],
      ['  { name: "Shopify store", from: 699 },', 'str'],
      ['  { name: "AI booking agent", from: 499 },', 'str'],
      [']', 'plain'],
    ],
  }
  return (
    <div className="flex h-full min-h-[440px] bg-[#1e1e1e] text-zinc-200">
      <div className="flex w-12 shrink-0 flex-col items-center gap-2 border-r border-white/10 bg-[#333333] py-3 text-zinc-400">
        {[
          ['explorer', FileCode, 'Explorer'], ['search', Search, 'Search'],
          ['git', GitBranch, 'Source Control'], ['extensions', LayoutGrid, 'Extensions'],
        ].map(([id, Icon, label]) => (
          <button key={id} title={label} aria-label={label} onClick={() => setActivity(id)} className={`relative grid h-11 w-11 place-items-center rounded-md hover:text-white ${activity === id ? 'text-white' : ''}`}>
            {activity === id && <span className="absolute left-0 top-1/2 h-7 w-[2px] -translate-y-1/2 bg-white" />}
            <Icon size={22} />
          </button>
        ))}
        <button title="Settings" aria-label="VS Code Settings" onClick={() => openApp('settings')} className="mt-auto grid h-11 w-11 place-items-center rounded-md hover:text-white">
          <Settings size={21} />
        </button>
      </div>
      <aside className="thin-scroll w-[210px] shrink-0 overflow-y-auto border-r border-white/10 bg-[#252526] p-3 max-[700px]:hidden">
        {activity === 'search' && (
          <div>
            <div className="px-1 pb-2 text-[11px] uppercase tracking-wider text-zinc-400">Search skills</div>
            <input autoFocus value={codeQuery} onChange={(e) => setCodeQuery(e.target.value)} placeholder="Search" aria-label="Search skills" className="w-full rounded bg-[#3c3c3c] px-2.5 py-1.5 text-[13px] text-white outline-none ring-1 ring-white/15 focus:ring-[#007acc]" />
            <div className="mt-3 space-y-1">
              {SKILLS.flatMap((g) => g.items.filter((i) => i.toLowerCase().includes(codeQuery.toLowerCase())).map((i) => ({ group: g.group, item: i }))).map(({ group, item }) => (
                <button key={item} onClick={() => setFile('skills.ts')} className="block w-full rounded px-2 py-1.5 text-left text-[12.5px] text-zinc-200 hover:bg-white/8">
                  {item} <span className="text-zinc-500">· {group}</span>
                </button>
              ))}
              {codeQuery && SKILLS.every((g) => g.items.every((i) => !i.toLowerCase().includes(codeQuery.toLowerCase()))) && (
                <p className="px-2 py-2 text-[12px] text-zinc-500">No results found.</p>
              )}
            </div>
          </div>
        )}
        {activity === 'git' && (
          <div>
            <div className="px-1 pb-2 text-[11px] uppercase tracking-wider text-zinc-400">Source Control</div>
            {[['feat: windows 11 portfolio v1.3', 'just now'], ['feat: system theme follows PC', 'today'], ['feat: copilot + terminal commands', 'today'], ['init: shohrabos desktop', 'today']].map(([msg, when]) => (
              <div key={msg} className="flex gap-2.5 rounded px-2 py-2 text-[12.5px] hover:bg-white/6">
                <GitBranch size={15} className="mt-0.5 shrink-0 text-zinc-400" />
                <span><span className="block leading-snug text-zinc-100">{msg}</span><span className="text-[11px] text-zinc-500">engsiam · {when}</span></span>
              </div>
            ))}
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="mt-3 block rounded bg-[#007acc] px-3 py-1.5 text-center text-[12.5px] font-medium text-white hover:bg-[#0065a9]">Open GitHub</a>
          </div>
        )}
        {activity === 'extensions' && (
          <div>
            <div className="px-1 pb-2 text-[11px] uppercase tracking-wider text-zinc-400">Extensions</div>
            {['Tailwind CSS IntelliSense', 'ESLint', 'Prettier', 'Rust Analyzer', 'GitLens'].map((name) => (
              <div key={name} className="rounded px-2 py-2.5 hover:bg-white/6">
                <div className="text-[12.5px] font-medium text-zinc-100">{name}</div>
                <button
                  onClick={() => setInstalled((prev) => { const next = new Set(prev); if (next.has(name)) next.delete(name); else next.add(name); return next })}
                  className={`mt-1.5 rounded px-2.5 py-1 text-[11.5px] font-medium ${installed.has(name) ? 'bg-white/12 text-zinc-200' : 'bg-[#007acc] text-white hover:bg-[#0065a9]'}`}
                >
                  {installed.has(name) ? 'Installed ✓' : 'Install'}
                </button>
              </div>
            ))}
          </div>
        )}
        {activity === 'explorer' && (<>
        <div className="px-1 pb-2 text-[11px] uppercase tracking-wider text-zinc-400">Explorer · Portfolio</div>
        {files.map((f) => (
          <button key={f} onClick={() => setFile(f)} className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-[13px] ${file === f ? 'bg-white/12 text-white' : 'text-zinc-300 hover:bg-white/6'}`}>
            <FileCode size={15} className="text-sky-400" /> {f}
          </button>
        ))}
        <div className="mt-5 px-1 text-[11px] uppercase tracking-wider text-zinc-400">Skill groups</div>
        {SKILLS.map((s) => (
          <div key={s.group} className="text-[12.5px] text-zinc-300">
            <button
              onClick={() => setOpenGroups((prev) => { const next = new Set(prev); if (next.has(s.group)) next.delete(s.group); else next.add(s.group); return next })}
              className="flex w-full items-center gap-1 rounded px-2 py-1 text-left hover:bg-white/6"
            >
              <span className={`text-zinc-500 transition ${openGroups.has(s.group) ? 'rotate-90' : ''}`}>▸</span> {s.group}
            </button>
            {openGroups.has(s.group) && <div className="ml-6 mt-0.5 text-[11.5px] leading-relaxed text-zinc-500">{s.items.join(' · ')}</div>}
          </div>
        ))}
        </>)}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex bg-[#252526] text-[13px]">
          {files.map((f) => (
            <button key={f} onClick={() => setFile(f)} className={`flex items-center gap-2 border-r border-black/40 px-4 py-2.5 ${file === f ? 'bg-[#1e1e1e] text-white' : 'text-zinc-400 hover:text-zinc-200'}`}>
              <FileCode size={14} className="text-sky-400" /> {f}
            </button>
          ))}
        </div>
        <div className="thin-scroll min-h-0 flex-1 overflow-auto p-5 font-mono text-[13.5px] leading-[1.75]">
          {code[file].map(([line, kind], i) => (
            <div key={i} className="flex gap-5 whitespace-pre">
              <span className="w-6 shrink-0 text-right text-zinc-600">{i + 1}</span>
              <span className={kind === 'comment' ? 'text-[#6a9955]' : kind === 'str' ? 'text-[#ce9178]' : 'text-[#d4d4d4]'}>{line}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 bg-[#007acc] px-4 py-1 text-[11.5px] text-white">
          <span className="flex items-center gap-1"><GitBranch size={12} /> main*</span>
          <span className="flex items-center gap-1"><Check size={12} /> 0 errors</span>
          <span className="ml-auto">TypeScript · UTF-8 · Ln 1, Col 1</span>
        </div>
      </div>
    </div>
  )
}

function ExperienceApp({ dark }) {
  const jobs = JOBS
  return (
    <div className="p-6 max-[700px]:p-4">
      <SectionTitle sub="The journey so far — every stop shipped real software.">Experience</SectionTitle>
      <div className="relative ml-2 space-y-4 border-l-2 border-[var(--accent)]/30 pl-7">
        {jobs.map((j) => (
          <div key={j.org} className="relative">
            <span className="absolute -left-[37px] top-4 grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)] ring-4 ring-[var(--accent)]/20">
              <Briefcase size={11} className="text-white" />
            </span>
            <Card dark={dark} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[16px] font-semibold">{j.role}</h3>
                <span className="rounded-full bg-[var(--accent)]/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--accent)]">{j.period}</span>
              </div>
              <div className="mt-0.5 text-[13.5px] font-medium opacity-70">{j.org}</div>
              <p className="mt-2 text-[13.5px] leading-relaxed opacity-80">{j.desc}</p>
            </Card>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <PrimaryBtn href={LINKS.linkedin}><Linkedin size={15} /> Full profile on LinkedIn</PrimaryBtn>
      </div>
    </div>
  )
}

function EdgeApp({ dark, openApp }) {
  const [tabs, setTabs] = useState([
    { id: 1, title: 'INFINISOFT TECHNOLOGY', url: 'www.infinisoftech.com', kind: 'infinisoft' },
    { id: 2, title: 'engsiam · GitHub', url: 'github.com/engsiam', kind: 'github' },
  ])
  const [activeId, setActiveId] = useState(1)
  const [address, setAddress] = useState('www.infinisoftech.com')
  const [bookmarks, setBookmarks] = useState(() => new Set(['www.infinisoftech.com']))
  const [history, setHistory] = useState([{ url: 'www.infinisoftech.com', kind: 'infinisoft', title: 'INFINISOFT TECHNOLOGY' }])
  const [histIdx, setHistIdx] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const tab = tabs.find((t) => t.id === activeId) || tabs[0]

  const kindFor = (raw) => {
    const u = raw.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '')
    if (u.includes('github')) return { url: 'github.com/engsiam', kind: 'github', title: 'engsiam · GitHub' }
    if (u.includes('linkedin')) return { url: 'linkedin.com/in/md-shohrab-hossain-dev', kind: 'linkedin', title: 'Md. Shohrab Hossain · LinkedIn' }
    if (u.includes('homam')) return { url: 'homam.shop', kind: 'homam', title: 'HOMAM Skincare' }
    if (u.includes('infinisoft') || u === '') return { url: 'www.infinisoftech.com', kind: 'infinisoft', title: 'INFINISOFT TECHNOLOGY' }
    return { url: `search: ${raw.trim()}`, kind: 'search', title: `${raw.trim()} — Search`, query: raw.trim() }
  }
  const navigate = (raw) => {
    const dest = kindFor(raw)
    setTabs((prev) => prev.map((t) => (t.id === activeId ? { ...t, ...dest } : t)))
    setAddress(dest.url)
    setHistory((h) => [...h.slice(0, histIdx + 1), dest])
    setHistIdx((i) => i + 1)
    setMenuOpen(false)
  }
  const goHistory = (idx) => {
    const dest = history[idx]
    if (!dest) return
    setHistIdx(idx)
    setTabs((prev) => prev.map((t) => (t.id === activeId ? { ...t, ...dest } : t)))
    setAddress(dest.url)
  }
  const newTab = () => {
    const id = Date.now()
    setTabs((prev) => [...prev, { id, title: 'New tab', url: '', kind: 'newtab' }])
    setActiveId(id)
    setAddress('')
    setMenuOpen(false)
  }
  const closeTab = (id) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.id !== id)
      if (next.length === 0) return [{ id: Date.now(), title: 'New tab', url: '', kind: 'newtab' }]
      if (id === activeId) setActiveId(next[next.length - 1].id)
      return next
    })
  }
  const toggleBookmark = () => {
    setBookmarks((prev) => {
      const next = new Set(prev)
      if (next.has(tab.url)) next.delete(tab.url)
      else next.add(tab.url)
      return next
    })
  }
  const refresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 700) }

  return (
    <div className="relative flex h-full min-h-[460px] flex-col">
      <div className={`flex items-end gap-1 overflow-x-auto px-3 pt-2 ${dark ? 'bg-white/[.04]' : 'bg-black/[.04]'}`}>
        {tabs.map((t) => (
          <div
            key={t.id}
            role="button" tabIndex={0}
            onClick={() => { setActiveId(t.id); setAddress(t.url) }}
            className={`flex shrink-0 items-center gap-2 rounded-t-lg px-3.5 py-2 text-[12.5px] ${t.id === activeId ? (dark ? 'bg-[#2b2b2b] font-medium' : 'bg-white font-medium shadow-sm') : 'opacity-65 hover:opacity-90'}`}
          >
            <Globe size={14} className="text-teal-500" />
            <span className="max-w-[170px] truncate">{t.title}</span>
            <button aria-label={`Close tab ${t.title}`} onClick={(e) => { e.stopPropagation(); closeTab(t.id) }} className={`ml-1 rounded p-0.5 ${dark ? 'hover:bg-white/15' : 'hover:bg-black/10'}`}><X size={12} /></button>
          </div>
        ))}
        <button aria-label="New tab" title="New tab" onClick={newTab} className={`mb-1.5 ml-1 grid h-7 w-7 shrink-0 place-items-center rounded-md text-lg leading-none ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}>+</button>
      </div>
      <div className={`flex items-center gap-1.5 px-3.5 py-2 ${dark ? 'bg-[#2b2b2b]' : 'bg-white'}`}>
        <button aria-label="Back" disabled={histIdx === 0} onClick={() => goHistory(histIdx - 1)} className={`rounded-md p-1.5 disabled:opacity-30 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><ArrowLeft size={17} /></button>
        <button aria-label="Forward" disabled={histIdx >= history.length - 1} onClick={() => goHistory(histIdx + 1)} className={`rounded-md p-1.5 disabled:opacity-30 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><ArrowRight size={17} /></button>
        <button aria-label="Refresh" onClick={refresh} className={`rounded-md p-1.5 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><RotateCw size={15} className={refreshing ? 'spinner-ring' : ''} /></button>
        <form
          onSubmit={(e) => { e.preventDefault(); navigate(address) }}
          className={`flex flex-1 items-center gap-2 rounded-full px-4 py-1.5 text-[13px] ring-1 ${dark ? 'bg-white/10 ring-white/10' : 'bg-black/[.05] ring-black/[.06]'}`}
        >
          <Lock size={13} className="shrink-0 text-emerald-600" />
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Search or enter web address" aria-label="Address bar" className="w-full bg-transparent outline-none placeholder:opacity-55" />
        </form>
        <button aria-label="Bookmark" title="Add this page to favorites" onClick={toggleBookmark} className={`rounded-md p-1.5 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}>
          <Star size={17} className={bookmarks.has(tab.url) ? 'fill-amber-400 text-amber-400' : 'opacity-70'} />
        </button>
        <button aria-label="Settings and more" onClick={() => setMenuOpen(!menuOpen)} className={`rounded-md p-1.5 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><MoreHorizontal size={18} /></button>
      </div>
      {menuOpen && (
        <div className={`panel-shadow anim-fade absolute right-3 top-[92px] z-30 w-[250px] rounded-lg p-1.5 text-[13px] ${dark ? 'acrylic-dark' : 'acrylic-light'}`}>
          <button onClick={newTab} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}><Plus2 /> New tab</button>
          <button onClick={() => { setMenuOpen(false); openApp('resume') }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}><Download size={15} /> Downloads</button>
          <button onClick={() => { setMenuOpen(false); openApp('settings', { payload: 'Personalization' }) }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}><Settings size={15} /> Settings</button>
          <div className={`my-1 h-px ${dark ? 'bg-white/15' : 'bg-black/10'}`} />
          <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wide opacity-55">History</div>
          {history.slice(-5).reverse().map((h, i) => (
            <button key={i} onClick={() => navigate(h.url)} className={`flex w-full items-center gap-3 truncate rounded-md px-3 py-1.5 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
              <Clock size={14} className="shrink-0 opacity-60" /> <span className="truncate">{h.title}</span>
            </button>
          ))}
          <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wide opacity-55">Favorites</div>
          {[...bookmarks].map((b) => (
            <button key={b} onClick={() => navigate(b)} className={`flex w-full items-center gap-3 truncate rounded-md px-3 py-1.5 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
              <Star size={14} className="shrink-0 fill-amber-400 text-amber-400" /> <span className="truncate">{b}</span>
            </button>
          ))}
        </div>
      )}
      {bookmarks.size > 0 && (
        <div className={`flex items-center gap-1 overflow-x-auto px-3.5 py-1 text-[12px] ${dark ? 'bg-[#2b2b2b]' : 'bg-white'}`}>
          {[...bookmarks].map((b) => (
            <button key={b} onClick={() => navigate(b)} className={`flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}>
              <Star size={11} className="fill-amber-400 text-amber-400" /> {b}
            </button>
          ))}
        </div>
      )}
      <div className="thin-scroll min-h-0 flex-1 overflow-auto" onClick={() => setMenuOpen(false)}>
        {tab.kind === 'infinisoft' && (
          <div className="relative h-full min-h-[460px] bg-white">
            {refreshing && <div className="absolute inset-x-0 top-0 z-10 h-[3px] animate-pulse bg-[var(--accent)]" />}
            <iframe
              key={`infinisoft-${refreshing}`}
              src="https://www.infinisoftech.com/"
              title="INFINISOFT TECHNOLOGY — original website"
              className="h-full min-h-[460px] w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              loading="eager"
            />
            <a
              href="https://www.infinisoftech.com/" target="_blank" rel="noreferrer"
              className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-black/70 px-3.5 py-1.5 text-[12px] font-medium text-white shadow-lg backdrop-blur hover:bg-black/85"
            >
              Open original <ExternalLink size={12} />
            </a>
          </div>
        )}
        {tab.kind === 'github' && (
          <div className={`min-h-full ${dark ? 'bg-[#0d1117] text-zinc-100' : 'bg-white text-zinc-900'}`}>
            <div className="mx-auto max-w-3xl px-6 py-10">
              <div className="flex items-center gap-5">
                <img src={shohrabPhoto} alt="" className="h-24 w-24 rounded-full object-cover ring-2 ring-zinc-300" />
                <div>
                  <h2 className="text-[26px] font-bold leading-tight">Md. Shohrab Hossain</h2>
                  <p className="opacity-60">engsiam · Full-Stack Engineer · INFINISOFT</p>
                  <a href={LINKS.github} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0969da]">github.com/engsiam <ExternalLink size={13} /></a>
                </div>
              </div>
              <h3 className="mb-3 mt-8 text-[15px] font-semibold">Pinned repositories</h3>
              <div className="grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
                {[['boltarc', 'Fast Rust archive tool for Windows — right-click ZIP in one click.', 'Rust'], ['agencyops-api', 'Production-style REST API, Swagger docs, 22/22 tests.', 'JavaScript'], ['snaplaunch', 'Launch apps with snap, clap and knock sounds.', 'Rust'], ['solokept', 'Offline receipt and tax expense scanner.', 'TypeScript']].map(([name, desc, lang]) => (
                  <a key={name} href={`${LINKS.github}/${name}`} target="_blank" rel="noreferrer" className={`rounded-lg border p-4 transition hover:shadow-md ${dark ? 'border-white/15 bg-white/[.04]' : 'border-black/10 bg-white'}`}>
                    <span className="font-semibold text-[#0969da]">{name}</span>
                    <p className="mt-1 text-[13px] leading-relaxed opacity-70">{desc}</p>
                    <span className="mt-2 flex items-center gap-1.5 text-[12px] opacity-60"><span className="h-2.5 w-2.5 rounded-full bg-orange-400" /> {lang}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab.kind === 'linkedin' && (
          <div className={`min-h-full ${dark ? 'bg-[#1b1f23] text-zinc-100' : 'bg-[#f4f2ee] text-zinc-900'}`}>
            <div className="mx-auto max-w-2xl px-6 py-10">
              <div className={`overflow-hidden rounded-xl shadow ${dark ? 'bg-[#24292f]' : 'bg-white'}`}>
                <div className="h-24 bg-gradient-to-r from-[#0a66c2] to-[#004182]" />
                <div className="px-6 pb-6">
                  <img src={shohrabPhoto} alt="" className="-mt-12 h-24 w-24 rounded-full object-cover ring-4 ring-white" />
                  <h2 className="mt-3 text-[24px] font-bold">Md. Shohrab Hossain</h2>
                  <p className="text-[14px] opacity-80">Full-Stack Engineer at INFINISOFT TECHNOLOGY · Next.js · React · Node.js</p>
                  <p className="mt-1 text-[13px] opacity-60">Bangladesh · Contact info</p>
                  <div className="mt-4 flex gap-2">
                    <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="rounded-full bg-[#0a66c2] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[#004182]">Connect</a>
                    <button onClick={() => openApp('mail')} className={`rounded-full px-4 py-1.5 text-[13px] font-semibold ring-1 ${dark ? 'ring-white/30' : 'ring-black/25'}`}>Message</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {tab.kind === 'homam' && (
          <div className="relative h-full min-h-[460px] bg-white">
            <iframe
              src="https://homam.shop/"
              title="HOMAM — original website"
              className="h-full min-h-[460px] w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              loading="lazy"
            />
            <a
              href="https://homam.shop/" target="_blank" rel="noreferrer"
              className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-black/70 px-3.5 py-1.5 text-[12px] font-medium text-white shadow-lg backdrop-blur hover:bg-black/85"
            >
              Open original <ExternalLink size={12} />
            </a>
          </div>
        )}
        {tab.kind === 'newtab' && (
          <div className={`min-h-full ${dark ? 'bg-[#202020]' : 'bg-[#f7f7f7]'}`}>
            <div className="mx-auto max-w-2xl px-6 pt-16 text-center">
              <AppGlyph app="edge" size={54} />
              <form onSubmit={(e) => { e.preventDefault(); navigate(address) }} className={`mx-auto mt-6 flex max-w-xl items-center gap-3 rounded-full px-5 py-3 shadow-md ring-1 ${dark ? 'bg-zinc-800 ring-white/15' : 'bg-white ring-black/10'}`}>
                <Search size={17} className="opacity-60" />
                <input autoFocus value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Search the web or type a URL — try github, linkedin, homam" className="w-full bg-transparent text-[14px] outline-none placeholder:opacity-55" />
              </form>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {[['INFINISOFT', 'infinisoftech.com'], ['GitHub', 'github.com/engsiam'], ['LinkedIn', 'linkedin.com'], ['HOMAM', 'homam.shop']].map(([label, url]) => (
                  <button key={label} onClick={() => navigate(url)} className={`flex w-[104px] flex-col items-center gap-2 rounded-xl px-2 py-4 shadow-sm ring-1 transition hover:-translate-y-0.5 ${dark ? 'bg-white/8 ring-white/12' : 'bg-white ring-black/[.06]'}`}>
                    <Globe size={26} className="text-teal-500" />
                    <span className="text-[12px] font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab.kind === 'search' && (
          <div className={`min-h-full ${dark ? 'bg-[#202020]' : 'bg-white'}`}>
            <div className="mx-auto max-w-2xl px-6 py-10">
              <div className="text-[13px] opacity-60">About 8 results for</div>
              <h2 className="text-[24px] font-semibold">“{tab.query}”</h2>
              <div className="mt-6 space-y-5">
                {PROJECTS.filter((p) => `${p.name} ${p.tag} ${p.desc}`.toLowerCase().includes((tab.query || '').toLowerCase().split(' ')[0])).concat(PROJECTS.slice(0, 3)).slice(0, 5).map((p, i) => (
                  <button key={`${p.name}-${i}`} onClick={() => openApp('projects')} className="block text-left">
                    <span className="text-[12.5px] opacity-60">shohrabos.netlify.app › projects</span>
                    <span className="block text-[18px] font-medium text-[var(--accent)] hover:underline">{p.name} — {p.tag}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-relaxed opacity-75">{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Plus2() {
  return <span className="grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-current text-[13px] font-bold leading-none">+</span>
}

function TerminalApp({ openApp, setThemePref, setWallpaper, closeSelf, payload, onBsod, onFullscreen, onTour, setOsMode, onRecruiter }) {
  const banner = [
    'ShohrabOS Terminal — Portfolio Edition v1.5',
    'INFINISOFT TECHNOLOGY · infinisoftech.com',
    'Type "help" for commands, "neofetch" for system info.',
    '',
  ]
  const [lines, setLines] = useState(banner)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const scrollRef = useRef(null)
  useEffect(() => { scrollRef.current?.scrollTo({ top: 999999 }) }, [lines])
  const autoTypedRef = useRef('')
  useEffect(() => {
    const cmd = payload?.autoType
    if (!cmd || autoTypedRef.current === cmd + lines.length) return
    autoTypedRef.current = cmd + lines.length
    let i = 0
    setInput('')
    const typeTimer = setInterval(() => {
      i += 1
      setInput(cmd.slice(0, i))
      if (i >= cmd.length) {
        clearInterval(typeTimer)
        setTimeout(() => { run(cmd); setInput('') }, 350)
      }
    }, 90)
    return () => clearInterval(typeTimer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payload])

  const appNames = {
    about: 'about', explorer: 'explorer', projects: 'projects', vscode: 'vscode', code: 'vscode',
    experience: 'experience', edge: 'edge', browser: 'edge', terminal: 'terminal', store: 'store',
    services: 'store', mail: 'mail', contact: 'mail', resume: 'resume', settings: 'settings',
    recycle: 'recycle', copilot: 'copilot', calculator: 'calculator', calc: 'calculator',
    notepad: 'notepad', paint: 'paint', photos: 'photos', clock: 'clock',
    minesweeper: 'minesweeper', mines: 'minesweeper', maps: 'maps', map: 'maps', taskmgr: 'taskmgr',
    achievements: 'achievements', trophies: 'achievements', guestbook: 'guestbook', notes: 'guestbook',
  }

  const run = (raw) => {
    const trimmed = raw.trim()
    const [cmdRaw, ...args] = trimmed.split(/\s+/)
    const cmd = (cmdRaw || '').toLowerCase()
    const arg = args.join(' ')
    const out = [`PS C:\\Users\\Shohrab> ${raw}`]
    const push = (...ls) => out.push(...ls)

    if (!cmd) { /* empty */ }
    else if (cmd === 'help') push(
      '  about · whoami · projects · skills · experience · services · price',
      '  contact · hire · social · github · linkedin · website',
      '  open <app>     e.g. open projects / open settings / open copilot',
      '  theme <dark|light|system>   wallpaper <blue|dark|pink|teal>',
      '  neofetch · systeminfo · ls · pwd · hostname · date · time · echo <text>',
      '  banner · clear (cls) · exit',
      '  fullscreen · tour · bsod (easter egg — you have been warned)',
      '  mac · windows · recruiter (30-second portfolio)',
    )
    else if (cmd === 'about' || cmd === 'whoami') push('Md. Shohrab Hossain — Full-Stack Engineer at INFINISOFT TECHNOLOGY, Bangladesh (remote worldwide).')
    else if (cmd === 'projects') { push('Opening Projects…'); setTimeout(() => openApp('projects'), 300) }
    else if (cmd === 'skills') push('Next.js · React · TypeScript · Tailwind · Node.js · Laravel · Rust · Shopify · PostgreSQL · MongoDB · AI Automation')
    else if (cmd === 'experience') push('INFINISOFT (2024–Present) · CodeThinker (2022–2024) · DIPTI (2017–2022) · BSc CSE, Bangladesh University')
    else if (cmd === 'services' || cmd === 'price' || cmd === 'pricing') { push('Website $499+ · Shopify $699+ · Web app $999+ · AI booking agent $499 + $149/mo'); setTimeout(() => openApp('store'), 600) }
    else if (cmd === 'contact') push(`Email:    ${LINKS.email}`, `LinkedIn: ${LINKS.linkedin}`, `GitHub:   ${LINKS.github}`, `Website:  ${LINKS.site}`)
    else if (cmd === 'hire') { push('Opening Mail — tell me about your project…'); setTimeout(() => openApp('mail'), 300) }
    else if (cmd === 'social') push(`LinkedIn: ${LINKS.linkedin}`, `GitHub:   ${LINKS.github}`)
    else if (cmd === 'github') { push('Opening GitHub in Edge…'); setTimeout(() => openApp('edge'), 300) }
    else if (cmd === 'linkedin') push(LINKS.linkedin)
    else if (cmd === 'website') push(LINKS.site)
    else if (cmd === 'open') {
      const target = appNames[arg.toLowerCase()]
      if (target) { push(`Opening ${APPS[target].title}…`); setTimeout(() => openApp(target), 250) }
      else push(`Unknown app "${arg}". Try: ${Object.keys(appNames).slice(0, 10).join(', ')}…`)
    }
    else if (cmd === 'theme') {
      const value = arg.toLowerCase()
      if (['dark', 'light', 'system'].includes(value)) { setThemePref(value); push(`Theme set to ${value}${value === 'system' ? ' — following your PC' : ''}.`) }
      else push('Usage: theme dark | theme light | theme system')
    }
    else if (cmd === 'wallpaper') {
      const map = { blue: 0, dark: 1, pink: 2, purple: 2, infinisoft: 2, teal: 3 }
      const value = map[arg.toLowerCase()]
      if (value !== undefined) { setWallpaper(value); push(`Wallpaper changed to ${WALLPAPERS[value].name}.`) }
      else push('Usage: wallpaper blue | dark | pink | teal')
    }
    else if (cmd === 'neofetch' || cmd === 'systeminfo') { unlockAchievement('neofetch'); push(
      '        ████████        shohrab@SHOHRAB-PC',
      '        ████████        ───────────────────',
      '        ████████        OS: ShohrabOS Portfolio Edition v1.5',
      '        ████████        Host: INFINISOFT TECHNOLOGY',
      '                        Kernel: React 19 + Tailwind CSS',
      '                        Shell: PowerShell (branded)',
      '                        DE: Windows 11 Fluent clone',
      '                        CPU: Full-Stack Engineer (9+ years)',
      '                        Memory: Next.js / React / Node / Rust',
      '                        Uptime: since 2017, still shipping',
    ) }
    else if (cmd === 'banner') push(...banner.slice(0, 2))
    else if (cmd === 'ls' || cmd === 'dir') push('    Directory: C:\\Users\\Shohrab', '', '  Projects\\        Resume.pdf      About Me', '  Services\\        Contact.txt     INFINISOFT.url')
    else if (cmd === 'pwd' || cmd === 'cd') push('C:\\Users\\Shohrab')
    else if (cmd === 'hostname') push('SHOHRAB-PC')
    else if (cmd === 'date') push(new Date().toDateString())
    else if (cmd === 'time') push(new Date().toLocaleTimeString())
    else if (cmd === 'echo') push(arg)
    else if (cmd === 'ver') push('ShohrabOS [Version 1.5.0] — INFINISOFT TECHNOLOGY')
    else if (cmd === 'ipconfig') push('IPv4 Address: 192.168.1.36', 'Gateway:      infinisoftech.com', 'Status:       Available for work')
    else if (cmd === 'clear' || cmd === 'cls') { setLines([]); return }
    else if (cmd === 'fullscreen') { push('Toggling full screen… (Esc to exit)'); setTimeout(() => onFullscreen && onFullscreen(), 250) }
    else if (cmd === 'tour') { push('Starting the guided tour…'); setTimeout(() => onTour && onTour(), 300) }
    else if (cmd === 'mac') { push('Switching to Mac mode…'); setTimeout(() => setOsMode && setOsMode('mac'), 300) }
    else if (cmd === 'windows') { push('Switching to Windows 11 mode…'); setTimeout(() => setOsMode && setOsMode('windows'), 300) }
    else if (cmd === 'linux' || cmd === 'ubuntu') { push('Switching to Linux (Ubuntu) mode…'); setTimeout(() => setOsMode && setOsMode('linux'), 300) }
    else if (cmd === 'recruiter') { push('Opening the 30-second portfolio…'); setTimeout(() => onRecruiter && onRecruiter(), 300) }
    else if (cmd === 'bsod') { push('Oh no.'); setLines((l) => [...l, ...out]); setTimeout(() => onBsod && onBsod(), 450); return }
    else if (cmd === 'exit') { push('Closing Terminal…'); setLines((l) => [...l, ...out]); setTimeout(() => closeSelf && closeSelf(), 350); return }
    else push(`'${cmd}' is not recognized as a command. Type "help".`)

    setLines((l) => [...l, ...out])
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length) {
        const idx = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1)
        setHistIdx(idx); setInput(history[idx])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx !== -1) {
        const idx = histIdx + 1
        if (idx >= history.length) { setHistIdx(-1); setInput('') }
        else { setHistIdx(idx); setInput(history[idx]) }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const commands = ['help', 'about', 'projects', 'skills', 'experience', 'services', 'contact', 'hire', 'open', 'theme', 'wallpaper', 'neofetch', 'systeminfo', 'clear', 'exit', 'banner', 'echo', 'date', 'fullscreen', 'tour', 'bsod', 'mac', 'windows', 'linux', 'recruiter']
      const match = commands.find((c) => c.startsWith(input.toLowerCase()) && input.trim())
      if (match) setInput(match + ' ')
    }
  }

  return (
    <div className="flex h-full min-h-[400px] flex-col bg-[#0c0c0c] font-mono text-[13.5px] text-zinc-200" onClick={() => document.getElementById('term-input')?.focus()}>
      <div className="flex gap-2 border-b border-white/10 bg-[#1b1b1b] px-3 pt-2 text-[12px]">
        <span className="flex items-center gap-2 rounded-t-md bg-[#0c0c0c] px-3.5 py-2"><Terminal size={13} /> PowerShell</span>
        <button
          aria-label="New terminal tab" title="New tab"
          onClick={() => { setLines([...banner]); setHistory([]); setHistIdx(-1); setInput(''); document.getElementById('term-input')?.focus() }}
          className="mb-0.5 grid h-7 w-7 place-items-center rounded-md text-base text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          +
        </button>
        <span className="ml-auto hidden items-center gap-2 py-2 pr-2 text-[11px] text-zinc-500 sm:flex">
          <span className="h-2 w-2 rounded-full bg-gradient-to-br from-pink-500 to-purple-600" /> INFINISOFT
        </span>
      </div>
      <div ref={scrollRef} className="thin-scroll flex-1 overflow-auto p-4 leading-[1.7]">
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${l.includes('INFINISOFT') ? 'text-fuchsia-300' : l.startsWith('PS ') ? 'text-zinc-400' : ''}`}>{l || ' '}</div>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (input.trim()) setHistory((h) => [...h, input])
            setHistIdx(-1)
            run(input)
            setInput('')
          }}
          className="flex items-center gap-2"
        >
          <span className="shrink-0 text-zinc-300">PS C:\Users\Shohrab&gt;</span>
          <input
            id="term-input"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="w-full bg-transparent text-white caret-white outline-none"
            autoComplete="off"
            spellCheck="false"
            aria-label="Terminal input"
          />
        </form>
      </div>
    </div>
  )
}

function StoreApp({ dark, openApp, payload }) {
  const content = useContent()
  const priceFor = { 'Business Website': `$${content.prices.website}`, 'Custom Web App': `$${content.prices.webapp}`, 'Shopify Store': `$${content.prices.shopify}`, 'AI Booking Agent': `$${content.prices.agent}` }
  const services = SERVICES.map((sv) => ({ ...sv, price: priceFor[sv.name] || sv.price, unit: sv.name === 'AI Booking Agent' ? `+ $${content.prices.agentMonthly}/mo` : sv.unit }))
  const bookingRef = useRef(null)
  const quoteRef = useRef(null)
  useEffect(() => {
    if (payload === 'booking') bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (payload === 'quote') quoteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [payload])
  return (
    <div className="p-6 max-[700px]:p-4">
      <div className="rounded-xl bg-gradient-to-r from-[#0067c0] to-[#4cc2ff] p-6 text-white shadow-md">
        <div className="text-[12px] font-medium uppercase tracking-wider text-white/85">Services Store</div>
        <h2 className="mt-1 text-[26px] font-semibold leading-tight">Hire Shohrab — pick your outcome</h2>
        <p className="mt-1 max-w-lg text-[13.5px] text-white/90">No feature-list selling. Tell me the business problem; I build the solution that pays for itself.</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
        {services.map((s) => (
          <Card key={s.name} dark={dark} className="p-5">
            <div className="flex items-start justify-between">
              <span className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow`}><s.icon size={23} /></span>
              <span className="text-right"><b className="block text-[20px]">{s.price}</b><span className="text-[11px] opacity-60">{s.unit}</span></span>
            </div>
            <h3 className="mt-3.5 text-[16px] font-semibold">{s.name}</h3>
            <p className="mt-1 text-[13px] leading-relaxed opacity-75">{s.desc}</p>
            <button onClick={() => openApp('mail')} className="mt-4 rounded-md bg-[var(--accent)] px-4 py-1.5 text-[13px] font-medium text-white hover:brightness-90">Get started</button>
          </Card>
        ))}
      </div>
      <div className="mt-5"><AvailabilityBadge dark={dark} /></div>
      <div ref={bookingRef} className="mt-5 scroll-mt-4"><BookingPanel dark={dark} /></div>
      <div ref={quoteRef} className="mt-5 scroll-mt-4"><QuotePanel dark={dark} /></div>
      <p className="mt-4 text-[12.5px] opacity-60">Every project includes premium branding, deployment and honest progress reporting. Final quote after a short discovery chat.</p>
    </div>
  )
}

function MailApp({ dark, openApp, payload }) {
  const [folder, setFolder] = useState('Inbox')
  const [form, setForm] = useState({ name: '', email: '', subject: 'New project enquiry', message: '' })
  const [sent, setSent] = useState([])
  const [drafts, setDrafts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shohrabos-drafts') || '[]') } catch { return [] }
  })
  const [reading, setReading] = useState(null)
  const [status, setStatus] = useState('')
  const inbox = [
    { id: 1, from: 'INFINISOFT TECHNOLOGY', subject: 'Welcome to ShohrabOS', body: 'Thanks for visiting my portfolio desktop. Every app here works — open Projects to see real products, or reply to this message to start your own project.', time: '9:41 AM' },
    { id: 2, from: 'WagScout', subject: 'Your AI booking agent is ready', body: 'Missed-call text-back, AI chat booking and reminders are live in the demo. Open the Services Store to see pricing: $499 + $149/month.', time: 'Yesterday' },
    { id: 3, from: 'GitHub', subject: 'engsiam shipped BoltArc', body: 'A fast Rust archive tool for Windows with right-click ZIP in one click. Download it from github.com/engsiam and test it on your PC.', time: 'Yesterday' },
  ]
  const field = `w-full rounded-md px-3.5 py-2.5 text-[14px] outline-none ring-1 transition focus:ring-2 focus:ring-[var(--accent)] ${dark ? 'bg-white/8 ring-white/15 placeholder:text-zinc-500' : 'bg-white ring-black/12 placeholder:text-zinc-400'}`
  const [sending, setSending] = useState(false)
  useEffect(() => { if (payload === 'compose') setFolder('Compose') }, [payload])
  const send = async () => {
    if (sending) return
    setSending(true)
    setStatus('Sending to Shohrab…')
    const out = await submitLead('contact', form)
    setSending(false)
    setSent((prev) => [{ id: Date.now(), from: 'Me', subject: form.subject, body: form.message, time: 'Just now' }, ...prev])
    if (out.ok) {
      setStatus('Message sent to Shohrab — he replies personally, usually within a day.')
      setForm({ name: '', email: '', subject: 'New project enquiry', message: '' })
    } else {
      setStatus('Could not send right now — your message is in Sent; please also email siam.softwareengineer@gmail.com.')
    }
  }
  const saveDraft = () => {
    const next = [{ id: Date.now(), ...form, time: 'Just now' }, ...drafts]
    setDrafts(next)
    localStorage.setItem('shohrabos-drafts', JSON.stringify(next))
    setStatus('Draft saved')
  }
  const list = folder === 'Inbox' ? inbox : folder === 'Sent' ? sent : drafts
  const compose = (
    <div className="thin-scroll min-w-0 flex-1 overflow-auto p-6 max-[700px]:p-4">
      <SectionTitle sub="Tell me about your project — I reply personally.">New message</SectionTitle>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
          <input className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className={field} placeholder="Your email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <input className={field} placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <textarea className={`${field} min-h-[170px] resize-y`} placeholder="What are you building? What outcome do you want — more sales, saved time, fewer missed customers?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <PrimaryBtn onClick={send}><Send size={15} /> {sending ? 'Sending…' : 'Send message'}</PrimaryBtn>
          <a href={`mailto:${LINKS.email}`} className="text-[12.5px] font-medium text-[var(--accent)] underline">or use your email app</a>
          <GhostBtn dark={dark} onClick={saveDraft}>Save draft</GhostBtn>
          {status && <span className="text-[12.5px] font-medium text-[var(--accent)]">{status}</span>}
        </div>
        <div className={`mt-8 border-t pt-5 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
          <p className="mb-2.5 text-[13px] font-semibold">Build-in-public newsletter</p>
          <NewsletterForm dark={dark} />
        </div>
      </div>
    </div>
  )
  return (
    <div className="flex h-full min-h-[460px]">
      <aside className={`w-[230px] shrink-0 border-r p-4 max-[700px]:hidden ${dark ? 'border-white/10 bg-white/[.03]' : 'border-black/[.07] bg-black/[.02]'}`}>
        <div className="flex items-center gap-3">
          <img src={shohrabPhoto} alt="" className="h-11 w-11 rounded-full object-cover" />
          <div className="min-w-0">
            <div className="truncate text-[13.5px] font-semibold">Shohrab Hossain</div>
            <div className="truncate text-[11.5px] opacity-60">{LINKS.email}</div>
          </div>
        </div>
        <button onClick={() => { setFolder('Compose'); setReading(null) }} className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white hover:brightness-90">
          <Pencil size={14} /> New mail
        </button>
        <div className="mt-4 space-y-0.5 text-[13px]">
          {[['Inbox', Mail, inbox.length], ['Sent', Send, sent.length], ['Drafts', FileText, drafts.length]].map(([label, Icon, count]) => (
            <button key={label} onClick={() => { setFolder(label); setReading(null) }} className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left ${folder === label ? (dark ? 'bg-white/12 font-medium' : 'bg-black/[.07] font-medium') : dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}>
              <Icon size={16} className="text-[var(--accent)]" /> {label}
              {count > 0 && <span className="ml-auto rounded-full bg-[var(--accent)] px-1.5 text-[10.5px] font-bold text-white">{count}</span>}
            </button>
          ))}
        </div>
        <div className="mt-5"><AvailabilityBadge dark={dark} /></div>
        <button onClick={() => openApp && openApp('store', { payload: 'booking' })} className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-[13px] font-semibold text-white shadow hover:brightness-110">
          <Calendar size={14} /> Book a call
        </button>
        <button onClick={() => openApp && openApp('copilot', { payload: 'chat' })} className={`mt-2 flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-[13px] font-medium ring-1 ${dark ? 'ring-white/15 hover:bg-white/10' : 'ring-black/10 hover:bg-black/5'}`}>
          <MessageSquare size={14} /> Chat with Shohrab
        </button>
        <div className="mt-6 space-y-1">
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] ${dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}><Linkedin size={16} className="text-[#0a66c2]" /> LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] ${dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}><Github size={16} /> GitHub · engsiam</a>
          <a href={LINKS.site} target="_blank" rel="noreferrer" className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] ${dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}><Globe size={16} className="text-teal-500" /> infinisoftech.com</a>
        </div>
      </aside>
      {folder === 'Compose' ? compose : reading ? (
        <div className="thin-scroll min-w-0 flex-1 overflow-auto p-6 max-[700px]:p-4">
          <button onClick={() => setReading(null)} className={`mb-4 flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] ${dark ? 'hover:bg-white/10' : 'hover:bg-black/[.05]'}`}><ArrowLeft size={15} /> Back to {folder}</button>
          <h2 className="text-[22px] font-semibold leading-tight">{reading.subject || '(no subject)'}</h2>
          <div className="mt-3 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--accent)] text-[14px] font-bold text-white">{(reading.from || 'M')[0]}</span>
            <div>
              <div className="text-[13.5px] font-semibold">{reading.from || 'Me'}</div>
              <div className="text-[12px] opacity-60">{reading.time}</div>
            </div>
          </div>
          <p className="mt-5 max-w-2xl whitespace-pre-wrap text-[14.5px] leading-relaxed opacity-90">{reading.body || reading.message}</p>
          <button
            onClick={() => { setForm({ ...form, subject: `Re: ${reading.subject}` }); setFolder('Compose'); setReading(null) }}
            className="mt-6 rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white hover:brightness-90"
          >
            Reply
          </button>
        </div>
      ) : (
        <div className="thin-scroll min-w-0 flex-1 overflow-auto">
          <div className={`flex items-center justify-between border-b px-5 py-3.5 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
            <span className="text-[16px] font-semibold">{folder}</span>
            <button onClick={() => setFolder('Compose')} className="rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:brightness-90 md:hidden">New mail</button>
          </div>
          {list.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Mail size={52} className="opacity-30" />
              <p className="mt-3 text-[14px] font-medium">Nothing in {folder} yet</p>
              <p className="mt-1 text-[12.5px] opacity-60">{folder === 'Drafts' ? 'Save a draft from New mail and it will appear here.' : 'Messages you send will appear here.'}</p>
            </div>
          ) : list.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                if (folder === 'Drafts') { setForm({ name: m.name || '', email: m.email || '', subject: m.subject || '', message: m.message || '' }); setFolder('Compose') }
                else setReading(m)
              }}
              className={`flex w-full items-start gap-3.5 border-b px-5 py-4 text-left ${dark ? 'border-white/[.07] hover:bg-white/[.06]' : 'border-black/[.05] hover:bg-black/[.03]'}`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[14px] font-bold text-white">{(m.from || 'M')[0]}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-[13.5px] font-semibold">{m.from || 'Draft'}</span>
                  <span className="shrink-0 text-[11.5px] opacity-55">{m.time}</span>
                </span>
                <span className="block truncate text-[13px] font-medium">{m.subject || '(no subject)'}</span>
                <span className="line-clamp-1 block truncate text-[12.5px] opacity-65">{m.body || m.message}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ResumeApp({ dark }) {
  const download = () => {
    const text = [
      'MD. SHOHRAB HOSSAIN',
      'Full-Stack Engineer · INFINISOFT TECHNOLOGY · Bangladesh (remote worldwide)',
      `LinkedIn: ${LINKS.linkedin}`,
      `GitHub: ${LINKS.github}`,
      `Website: ${LINKS.site}`,
      '',
      'EXPERIENCE',
      'INFINISOFT TECHNOLOGY — Full-Stack Engineer (Jun 2024 – Present)',
      'CodeThinker — Software Engineer (Jan 2022 – Mar 2024)',
      'DIPTI — Software Developer (2017 – 2022)',
      '',
      'EDUCATION',
      'BSc in Computer Science & Engineering, Bangladesh University (2014 – 2017)',
      '',
      'SKILLS',
      'Next.js · React · TypeScript · Tailwind CSS · Node.js · Laravel · Rust · Shopify · PostgreSQL · MongoDB · Supabase · AI Automation',
    ].join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'Md-Shohrab-Hossain-Resume.txt'
    a.click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className={`min-h-full p-6 max-[700px]:p-3 ${dark ? 'bg-black/25' : 'bg-zinc-200/70'}`}>
      <div className="mx-auto mb-4 flex max-w-[680px] items-center justify-between">
        <span className="text-[13px] opacity-70">Resume.pdf · 1 page</span>
        <PrimaryBtn onClick={download}><Download size={15} /> Download</PrimaryBtn>
      </div>
      <div className="mx-auto max-w-[680px] rounded-sm bg-white p-9 text-zinc-900 shadow-xl max-[700px]:p-6">
        <div className="flex items-center gap-5 border-b-2 border-[var(--accent)] pb-5">
          <img src={shohrabPhoto} alt="" className="h-20 w-20 rounded-full object-cover" />
          <div>
            <h2 className="text-[26px] font-bold leading-tight">Md. Shohrab Hossain</h2>
            <p className="text-[14px] text-[var(--accent)]">Full-Stack Engineer · INFINISOFT TECHNOLOGY</p>
            <p className="mt-1 text-[12px] text-zinc-500">Bangladesh · Remote worldwide · linkedin.com/in/md-shohrab-hossain-dev · github.com/engsiam</p>
          </div>
        </div>
        {[
          ['Summary', 'Full-stack engineer with 9+ years shipping websites, web apps, e-commerce and AI automation. Premium UI/UX, honest numbers, outcome-first delivery.'],
          ['Experience', 'INFINISOFT TECHNOLOGY (2024–Present) · CodeThinker (2022–2024) · DIPTI (2017–2022)'],
          ['Education', 'BSc in Computer Science & Engineering, Bangladesh University (2014–2017)'],
          ['Skills', 'Next.js, React, TypeScript, Tailwind CSS, Node.js, Laravel, Rust, Shopify, PostgreSQL, MongoDB, Supabase, AI automation, SEO'],
          ['Selected work', 'WagScout AI booking agent · Reelora automation · HOMAM e-commerce · BoltArc (Rust) · CaptionForge Studio · Kodmora LMS · AgencyOps API'],
        ].map(([title, body]) => (
          <div key={title} className="mt-5">
            <h3 className="text-[12px] font-bold uppercase tracking-widest text-[var(--accent)]">{title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-700">{body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsApp({ dark, payload, openApp, theme, themePref, setThemePref, systemDark, wallpaper, setWallpaper, accent, setAccent, lockWallpaper, setLockWallpaper, osMode = 'windows', setOsMode, onRecruiter }) {
  const [page, setPage] = useState(payload || 'Personalization')
  const [settingsQuery, setSettingsQuery] = useState('')
  const [helloOn, setHelloOn] = useState(true)
  const [updateStage, setUpdateStage] = useState('idle') // idle | checking | done
  const [updateProgress, setUpdateProgress] = useState(0)
  const [analytics, setAnalytics] = useState(readAnalytics)
  const checkUpdates = () => {
    setUpdateStage('checking')
    setUpdateProgress(0)
    const started = Date.now()
    const timer = setInterval(() => {
      const pct = Math.min(100, Math.round(((Date.now() - started) / 1600) * 100))
      setUpdateProgress(pct)
      if (pct >= 100) { clearInterval(timer); setUpdateStage('done'); playFx('notify') }
    }, 90)
  }
  const themePacks = [
    { name: 'Bloom Blue Light', wallpaper: 0, accent: '#0067c0', mode: 'light', note: 'Classic Windows blue' },
    { name: 'Bloom Dark', wallpaper: 1, accent: '#8764b8', mode: 'dark', note: 'Deep blue night' },
    { name: 'INFINISOFT Pink', wallpaper: 2, accent: '#c239b3', mode: 'dark', note: 'Brand pink-purple' },
    { name: 'Teal Night', wallpaper: 3, accent: '#038387', mode: 'dark', note: 'Calm teal glow' },
  ]
  const applyThemePack = (pack) => { setWallpaper(pack.wallpaper); setAccent(pack.accent); setThemePref(pack.mode); playFx('snap') }
  useEffect(() => { if (payload) setPage(payload) }, [payload])
  const pages = [
    { label: 'Home', icon: Home }, { label: 'System', icon: Monitor }, { label: 'Personalization', icon: Palette },
    { label: 'Apps', icon: LayoutGrid }, { label: 'Accounts', icon: User },
    { label: 'Privacy & analytics', icon: BarChart3 }, { label: 'Admin', icon: Shield },
    { label: 'Windows Update', icon: RefreshCw }, { label: 'About', icon: Info },
  ]
  const accents = ['#0067c0', '#8764b8', '#c239b3', '#ca5010', '#107c10', '#038387', '#b4009e']
  return (
    <div className="flex h-full min-h-[480px]">
      <aside className={`w-[240px] shrink-0 border-r p-4 max-[700px]:hidden ${dark ? 'border-white/10 bg-white/[.03]' : 'border-black/[.07] bg-black/[.02]'}`}>
        <div className="flex items-center gap-3 px-1">
          <img src={shohrabPhoto} alt="" className="h-12 w-12 rounded-full object-cover" />
          <div>
            <div className="text-[14px] font-semibold leading-tight">Shohrab Hossain</div>
            <div className="text-[11.5px] opacity-60">INFINISOFT TECHNOLOGY</div>
          </div>
        </div>
        <div className={`mt-4 flex items-center gap-2 rounded-md px-3 py-2 text-[12.5px] ring-1 ${dark ? 'bg-white/8 ring-white/10' : 'bg-white ring-black/[.08]'}`}>
          <Search size={14} className="shrink-0 opacity-60" />
          <input value={settingsQuery} onChange={(e) => setSettingsQuery(e.target.value)} placeholder="Find a setting" aria-label="Find a setting" className="w-full bg-transparent outline-none placeholder:opacity-55" />
        </div>
        <div className="mt-4 space-y-0.5">
          {pages.filter(({ label }) => label.toLowerCase().includes(settingsQuery.trim().toLowerCase())).map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => setPage(label)} className={`relative flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-[13.5px] ${page === label ? (dark ? 'bg-white/12 font-medium' : 'bg-black/[.07] font-medium') : dark ? 'hover:bg-white/8' : 'hover:bg-black/[.04]'}`}>
              {page === label && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full" style={{ background: accent }} />}
              <Icon size={18} className="opacity-80" /> {label}
            </button>
          ))}
        </div>
      </aside>
      <div className="thin-scroll min-w-0 flex-1 overflow-auto p-7 max-[700px]:p-4">
        <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1 min-[701px]:hidden">
          {pages.map(({ label, icon: Icon }) => (
            <button key={label} aria-label={`Settings ${label}`} onClick={() => setPage(label)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-medium ring-1 transition ${page === label ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12' : 'bg-white ring-black/10'}`}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
        {page === 'Home' ? (
          <>
            <SectionTitle sub="Recommended settings and quick actions.">Home</SectionTitle>
            <Card dark={dark} className="flex flex-wrap items-center gap-5 p-6">
              <img src={shohrabPhoto} alt="" className="h-20 w-20 rounded-full object-cover" />
              <div className="min-w-[220px] flex-1">
                <div className="text-[20px] font-semibold">Md. Shohrab Hossain</div>
                <div className="text-[13px] opacity-65">INFINISOFT TECHNOLOGY · {LINKS.email}</div>
                <div className="mt-1 text-[13px] opacity-65">Your PC is in {systemDark ? 'Dark' : 'Light'} mode — this desktop follows it.</div>
              </div>
              <PrimaryBtn onClick={() => openApp('about')}>View profile</PrimaryBtn>
            </Card>
            <div className="mt-4 grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
              {[
                ['Personalization', 'Wallpaper, lock screen, theme and accent colour', Palette],
                ['System', 'Device specifications and storage', Monitor],
                ['Apps', 'Installed apps on ShohrabOS', LayoutGrid],
                ['Accounts', 'Your info and sign-in options', User],
              ].map(([label, desc, Icon]) => (
                <Card key={label} dark={dark} onClick={() => setPage(label)} className="flex items-center gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]"><Icon size={21} /></span>
                  <span>
                    <span className="block font-semibold">{label}</span>
                    <span className="block text-[12.5px] opacity-65">{desc}</span>
                  </span>
                  <ChevronRight size={16} className="ml-auto shrink-0 opacity-50" />
                </Card>
              ))}
            </div>
          </>
        ) : page === 'System' ? (
          <>
            <SectionTitle sub="Device specifications for SHOHRAB-PC.">System</SectionTitle>
            <Card dark={dark} className="overflow-hidden">
              {[
                ['Device name', 'SHOHRAB-PC'],
                ['Processor', 'Full-Stack Engineer — Next.js · React · Node.js · Rust'],
                ['Installed RAM', '9+ years of shipping real products'],
                ['System type', 'Windows 11 portfolio experience in the browser'],
                ['Edition', 'ShohrabOS Portfolio Edition v1.5'],
                ['Organisation', 'INFINISOFT TECHNOLOGY · infinisoftech.com'],
              ].map(([k, v], i) => (
                <div key={k} className={`grid grid-cols-[190px_1fr] gap-4 px-5 py-3 text-[13.5px] max-[640px]:grid-cols-1 max-[640px]:gap-0.5 ${i % 2 ? (dark ? 'bg-white/[.03]' : 'bg-black/[.025]') : ''}`}>
                  <span className="opacity-60">{k}</span><span className="font-medium">{v}</span>
                </div>
              ))}
            </Card>
            <h3 className="mb-3 mt-7 text-[14px] font-semibold">Storage</h3>
            <Card dark={dark} className="p-5">
              <div className="flex justify-between text-[13px]"><span className="font-medium">Portfolio (D:)</span><span className="opacity-65">8 projects · 21 apps</span></div>
              <div className={`mt-3 h-3 overflow-hidden rounded-full ${dark ? 'bg-white/12' : 'bg-black/10'}`}>
                <div className="h-full w-[72%] rounded-full bg-[var(--accent)]" />
              </div>
              <div className="mt-2 text-[12px] opacity-60">72% talent, 28% room to grow</div>
            </Card>
            <div className="mt-5 flex flex-wrap gap-2">
              <GhostBtn dark={dark} onClick={() => setPage('Personalization')}><Palette size={15} /> Personalization</GhostBtn>
              <GhostBtn dark={dark} onClick={() => setPage('About')}><Info size={15} /> About</GhostBtn>
            </div>
          </>
        ) : page === 'Apps' ? (
          <>
            <SectionTitle sub="Every app on this desktop works — click to open.">Installed apps</SectionTitle>
            <div className="space-y-1.5">
              {Object.keys(APPS).sort((a, b) => APPS[a].title.localeCompare(APPS[b].title)).map((app) => (
                <Card key={app} dark={dark} onClick={() => openApp(app)} className="flex w-full items-center gap-4 px-4 py-3">
                  <AppGlyph app={app} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium">{APPS[app].title}</span>
                    <span className="block text-[12px] opacity-60">{APPS[app].sub} · INFINISOFT</span>
                  </span>
                  <span className="text-[12px] opacity-55">v1.5</span>
                  <ChevronRight size={15} className="opacity-45" />
                </Card>
              ))}
            </div>
          </>
        ) : page === 'Accounts' ? (
          <>
            <SectionTitle sub="Your info and sign-in options.">Accounts</SectionTitle>
            <Card dark={dark} className="flex flex-wrap items-center gap-5 p-6">
              <img src={shohrabPhoto} alt="" className="h-20 w-20 rounded-full object-cover" />
              <div>
                <div className="text-[19px] font-semibold">Md. Shohrab Hossain</div>
                <div className="text-[13px] opacity-65">{LINKS.email}</div>
                <div className="text-[13px] opacity-65">Administrator · INFINISOFT TECHNOLOGY</div>
              </div>
            </Card>
            <Card dark={dark} className="mt-4 flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]"><Shield size={21} /></span>
              <span className="flex-1">
                <span className="block font-semibold">Windows Hello sign-in</span>
                <span className="block text-[12.5px] opacity-65">Sign in to the lock screen with one click or Enter — no password needed for visitors.</span>
              </span>
              <button
                role="switch" aria-checked={helloOn} aria-label="Windows Hello sign-in"
                onClick={() => setHelloOn(!helloOn)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${helloOn ? 'bg-[var(--accent)]' : dark ? 'bg-white/20' : 'bg-black/20'}`}
              >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${helloOn ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </Card>
            <div className="mt-5 flex flex-wrap gap-2">
              <GhostBtn dark={dark} href={LINKS.linkedin}><Linkedin size={15} /> LinkedIn</GhostBtn>
              <GhostBtn dark={dark} href={LINKS.github}><Github size={15} /> GitHub</GhostBtn>
              <GhostBtn dark={dark} onClick={() => openApp('mail')}><Mail size={15} /> Email Shohrab</GhostBtn>
            </div>
          </>
        ) : page === 'Privacy & analytics' ? (
          <>
            <SectionTitle sub="Your usage on this device only — nothing leaves your browser.">Privacy & analytics</SectionTitle>
            <Card dark={dark} className="flex items-start gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]"><Shield size={21} /></span>
              <span className="text-[13.5px] leading-relaxed">
                ShohrabOS counts app opens and feature use in <b>your browser's local storage</b> so you can see your own
                exploration below. There is no external tracker, no account and no server collecting it.
                Events are also pushed to <span className="font-mono text-[12px]">window.dataLayer</span> / <span className="font-mono text-[12px]">window.shohrabTrack</span> for gtag-ready setups.
              </span>
            </Card>
            {(() => {
              const entries = Object.entries(analytics.appOpens || {}).sort((a, b) => b[1] - a[1])
              const max = Math.max(1, ...entries.map(([, n]) => n))
              const totalOpens = entries.reduce((sum, [, n]) => sum + n, 0)
              const most = entries[0]
              return (
                <>
                  <div className="mt-4 grid grid-cols-3 gap-3 max-[640px]:grid-cols-1">
                    <Card dark={dark} className="p-4">
                      <div className="text-[26px] font-semibold text-[var(--accent)]">{totalOpens}</div>
                      <div className="text-[12px] opacity-65">Total app opens (this device)</div>
                    </Card>
                    <Card dark={dark} className="p-4">
                      <div className="truncate text-[20px] font-semibold text-[var(--accent)]">{most ? (APPS[most[0]]?.title || most[0]) : '—'}</div>
                      <div className="text-[12px] opacity-65">Most-opened app{most ? ` · ${most[1]}×` : ''}</div>
                    </Card>
                    <Card dark={dark} className="p-4">
                      <div className="text-[26px] font-semibold text-[var(--accent)]">{analytics.total || 0}</div>
                      <div className="text-[12px] opacity-65">Tracked events (local only)</div>
                    </Card>
                  </div>
                  <h3 className="mb-3 mt-7 text-[14px] font-semibold">App opens</h3>
                  <Card dark={dark} className="space-y-2.5 p-5">
                    {entries.length === 0 && <p className="text-[13px] opacity-65">No app opens recorded yet — open a few apps and come back.</p>}
                    {entries.map(([app, n]) => (
                      <div key={app} className="flex items-center gap-3 text-[13px]">
                        <span className="w-[150px] shrink-0 truncate font-medium max-[560px]:w-[110px]">{APPS[app]?.title || app}</span>
                        <span className={`h-4 flex-1 overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-black/[.07]'}`}>
                          <span className="block h-full rounded-full bg-gradient-to-r from-pink-500 to-purple-600" style={{ width: `${Math.max(4, (n / max) * 100)}%` }} />
                        </span>
                        <span className="w-8 shrink-0 text-right font-semibold">{n}</span>
                      </div>
                    ))}
                  </Card>
                </>
              )
            })()}
            <div className="mt-5 flex flex-wrap gap-2">
              <GhostBtn dark={dark} onClick={() => {
                localStorage.removeItem('shohrabos-analytics')
                setAnalytics(readAnalytics())
                playFx('click')
              }}><Trash2 size={15} /> Clear analytics data</GhostBtn>
              <GhostBtn dark={dark} onClick={() => setAnalytics(readAnalytics())}><RefreshCw size={15} /> Refresh</GhostBtn>
            </div>
          </>
        ) : page === 'Admin' ? (
          <>
            <SectionTitle sub="Inbox, live chat, analytics and live site content — PIN protected.">Admin</SectionTitle>
            <div className="-m-2"><AdminPanel dark={dark} /></div>
          </>
        ) : page === 'Windows Update' ? (
          <>
            <SectionTitle sub="Keep ShohrabOS up to date.">Windows Update</SectionTitle>
            <Card dark={dark} className="p-6">
              <div className="flex flex-wrap items-center gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                  {updateStage === 'done' ? <Check size={28} /> : <RefreshCw size={28} className={updateStage === 'checking' ? 'animate-spin' : ''} />}
                </span>
                <div className="min-w-[220px] flex-1">
                  <div className="text-[17px] font-semibold">
                    {updateStage === 'checking' ? `Checking for updates… ${updateProgress}%`
                      : updateStage === 'done' ? "You're up to date · ShohrabOS 1.5.0"
                      : 'ShohrabOS 1.5.0 is installed'}
                  </div>
                  <div className="text-[13px] opacity-65">
                    {updateStage === 'done' ? 'Last checked just now · INFINISOFT TECHNOLOGY' : 'Recruiter mode, Mac mode, achievements, guestbook and real AI Copilot included.'}
                  </div>
                  {updateStage === 'checking' && (
                    <div className={`mt-3 h-2 overflow-hidden rounded-full ${dark ? 'bg-white/12' : 'bg-black/10'}`}>
                      <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${updateProgress}%` }} />
                    </div>
                  )}
                </div>
                <PrimaryBtn onClick={checkUpdates}>{updateStage === 'checking' ? 'Checking…' : 'Check for updates'}</PrimaryBtn>
              </div>
            </Card>
            <h3 className="mb-3 mt-7 text-[14px] font-semibold">Update history</h3>
            <div className="space-y-1.5">
              {[
                ['ShohrabOS 1.5.0 — Now fully dynamic', 'Real email inbox, book-a-call, instant quote estimator, shared guestbook wall, live presence, live chat with Shohrab, admin panel and obvious Windows/macOS switching'],
                ['ShohrabOS 1.4.0 — Two operating systems, one portfolio', '30-second recruiter portfolio, Mac mode with Dock + menu bar, achievements, guestbook, deep links, local analytics, real AI Copilot'],
                ['ShohrabOS 1.3.0 — WOW update', 'Sound FX, night light, Snap Assist, clipboard, emoji, guided tour, Minesweeper, Maps, theme packs, PWA install'],
                ['ShohrabOS 1.2.1 — Full screen everywhere', 'Lock-screen pill, Start footer, tray and right-click menus; Netlify badge removed'],
                ['ShohrabOS 1.1.1 — Snap Layouts fix', 'Flyout survives the real mouse path; 45 functional tests'],
                ['ShohrabOS 1.1.0 — Everything functional', '19 apps, real Edge site, branded Terminal, Task Manager, power menu'],
                ['ShohrabOS 1.0.0 — First desktop', 'Lock screen, Start, Explorer, theme follows your PC'],
              ].map(([title, desc]) => (
                <Card key={title} dark={dark} className="flex items-start gap-4 px-5 py-4">
                  <Check size={17} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>
                    <span className="block text-[14px] font-medium">{title}</span>
                    <span className="block text-[12.5px] opacity-65">{desc}</span>
                  </span>
                </Card>
              ))}
            </div>
          </>
        ) : page === 'About' ? (
          <>
            <SectionTitle sub="Portfolio OS — built with React and Tailwind CSS">About</SectionTitle>
            <Card dark={dark} className="flex items-center gap-5 p-6">
              <WindowsLogo size={64} />
              <div>
                <div className="text-[20px] font-semibold">ShohrabOS</div>
                <div className="text-[13px] opacity-65">Portfolio Edition · Version 1.5</div>
                <div className="mt-1 text-[13px] opacity-65">A Windows 11 desktop experience in the browser.</div>
              </div>
            </Card>
            <Card dark={dark} className="mt-4 overflow-hidden">
              {[
                ['Developer', 'Md. Shohrab Hossain'],
                ['Company', 'INFINISOFT TECHNOLOGY'],
                ['Website', 'infinisoftech.com'],
                ['LinkedIn', 'linkedin.com/in/md-shohrab-hossain-dev'],
                ['GitHub', 'github.com/engsiam'],
                ['Version', '1.5.0'],
                ['Copyright', `© ${new Date().getFullYear()} Md. Shohrab Hossain. All rights reserved.`],
              ].map(([k, v], i) => (
                <div key={k} className={`grid grid-cols-[170px_1fr] gap-4 px-5 py-3 text-[13.5px] max-[560px]:grid-cols-1 max-[560px]:gap-0.5 ${i % 2 ? (dark ? 'bg-white/[.03]' : 'bg-black/[.025]') : ''}`}>
                  <span className="opacity-60">{k}</span><span className="font-medium">{v}</span>
                </div>
              ))}
            </Card>
          </>
        ) : (
          <>
            <SectionTitle sub="Make this desktop yours — changes apply instantly.">Personalization</SectionTitle>
            <h3 className="mb-1 text-[14px] font-semibold">Operating system</h3>
            <p className="mb-3 text-[12.5px] opacity-65">One portfolio, three desktops. Switch the whole shell — every app keeps working.</p>
            <div className="grid grid-cols-3 gap-3 max-[820px]:grid-cols-1">
              <button aria-label="Operating system Windows 11" aria-pressed={osMode === 'windows'} onClick={() => setOsMode && setOsMode('windows')}
                className={`rounded-xl p-5 text-left ring-2 transition ${osMode === 'windows' ? 'ring-[var(--accent)]' : dark ? 'ring-white/12 hover:ring-white/30' : 'ring-black/10 hover:ring-black/25'} ${dark ? 'bg-white/[.05]' : 'bg-white shadow-sm'}`}>
                <WindowsLogo size={34} />
                <span className="mt-3 flex items-center gap-2 font-semibold">Windows 11 {osMode === 'windows' && <Check size={16} className="text-[var(--accent)]" />}</span>
                <span className="mt-0.5 block text-[12.5px] opacity-65">Start menu, taskbar, Snap Layouts</span>
              </button>
              <button aria-label="Operating system macOS" aria-pressed={osMode === 'mac'} onClick={() => setOsMode && setOsMode('mac')}
                className={`rounded-xl p-5 text-left ring-2 transition ${osMode === 'mac' ? 'ring-[var(--accent)]' : dark ? 'ring-white/12 hover:ring-white/30' : 'ring-black/10 hover:ring-black/25'} ${dark ? 'bg-white/[.05]' : 'bg-white shadow-sm'}`}>
                <Apple size={34} />
                <span className="mt-3 flex items-center gap-2 font-semibold">macOS {osMode === 'mac' && <Check size={16} className="text-[var(--accent)]" />}</span>
                <span className="mt-0.5 block text-[12.5px] opacity-65">Menu bar, Dock, Launchpad, traffic lights</span>
              </button>
              <button aria-label="Operating system Linux" aria-pressed={osMode === 'linux'} onClick={() => setOsMode && setOsMode('linux')}
                className={`rounded-xl p-5 text-left ring-2 transition ${osMode === 'linux' ? 'ring-[var(--accent)]' : dark ? 'ring-white/12 hover:ring-white/30' : 'ring-black/10 hover:ring-black/25'} ${dark ? 'bg-white/[.05]' : 'bg-white shadow-sm'}`}>
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#e95420] text-[16px] font-black text-white">◉</span>
                <span className="mt-3 flex items-center gap-2 font-semibold">Linux {osMode === 'linux' && <Check size={16} className="text-[var(--accent)]" />}</span>
                <span className="mt-0.5 block text-[12.5px] opacity-65">Ubuntu top bar, Dock, Activities</span>
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <GhostBtn dark={dark} onClick={() => onRecruiter && onRecruiter()}><BadgeCheck size={15} /> Open 30-second portfolio</GhostBtn>
            </div>
            <h3 className="mb-1 mt-7 text-[14px] font-semibold">Theme packs</h3>
            <p className="mb-3 text-[12.5px] opacity-65">One click sets wallpaper, accent colour and mode together.</p>
            <div className="grid grid-cols-4 gap-3 max-[820px]:grid-cols-2">
              {themePacks.map((pack) => (
                <button key={pack.name} aria-label={`Theme pack ${pack.name}`} onClick={() => applyThemePack(pack)}
                  className="overflow-hidden rounded-lg text-left ring-2 ring-transparent transition hover:ring-[var(--accent)]">
                  <span className="relative block h-[72px]" style={{ background: WALLPAPERS[pack.wallpaper].base }}>
                    <span className="absolute -right-5 -top-7 h-24 w-24 rounded-full opacity-70 blur-xl" style={{ background: WALLPAPERS[pack.wallpaper].blobs[0] }} />
                    <span className="absolute bottom-2 left-2 h-4 w-4 rounded-full ring-2 ring-white/70" style={{ background: pack.accent }} />
                    <span className="absolute bottom-2 right-2 rounded bg-black/35 px-1.5 py-0.5 text-[10px] font-medium capitalize text-white">{pack.mode}</span>
                  </span>
                  <span className={`block px-2.5 py-2 ${dark ? 'bg-white/8' : 'bg-white'}`}>
                    <span className="block text-[12px] font-semibold">{pack.name}</span>
                    <span className="block text-[11px] opacity-60">{pack.note}</span>
                  </span>
                </button>
              ))}
            </div>
            <h3 className="mb-3 mt-7 text-[14px] font-semibold">Background</h3>
            <div className="grid grid-cols-4 gap-3 max-[820px]:grid-cols-2">
              {WALLPAPERS.map((wp, i) => (
                <button key={wp.name} onClick={() => setWallpaper(i)} className={`overflow-hidden rounded-lg text-left ring-2 transition ${wallpaper === i ? 'ring-[var(--accent)]' : 'ring-transparent hover:ring-black/20'}`}>
                  <span className="relative block h-[86px]" style={{ background: wp.base }}>
                    <span className="absolute -right-6 -top-8 h-28 w-28 rounded-full opacity-70 blur-xl" style={{ background: wp.blobs[0] }} />
                    <span className="absolute -bottom-10 right-4 h-28 w-28 rounded-full opacity-80 blur-xl" style={{ background: wp.blobs[2] }} />
                    {wallpaper === i && <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)] text-white"><Check size={12} /></span>}
                  </span>
                  <span className={`block px-2.5 py-2 text-[12px] font-medium ${dark ? 'bg-white/8' : 'bg-white'}`}>{wp.name}</span>
                </button>
              ))}
            </div>

            <h3 className="mb-1 mt-7 text-[14px] font-semibold">Lock screen</h3>
            <p className="mb-3 text-[12.5px] opacity-65">Choose the picture shown on the lock screen. Press Win+L to preview it.</p>
            <div className="flex flex-wrap items-start gap-4">
              <div className="relative h-[150px] w-[240px] shrink-0 overflow-hidden rounded-lg shadow-md ring-1 ring-black/15">
                <Wallpaper index={lockWallpaper ?? wallpaper} />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <span className="text-[30px] font-semibold leading-none drop-shadow">9:41</span>
                  <span className="mt-1 text-[11px] drop-shadow">Saturday, December 26</span>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-3 gap-2.5 max-[640px]:grid-cols-2">
                <button onClick={() => setLockWallpaper(null)} className={`rounded-lg px-3 py-3 text-left text-[12.5px] font-medium ring-2 transition ${lockWallpaper === null ? 'ring-[var(--accent)]' : dark ? 'bg-white/8 ring-transparent hover:ring-white/25' : 'bg-white ring-black/10'}`}>
                  Same as desktop {lockWallpaper === null && <Check size={14} className="mt-1 text-[var(--accent)]" />}
                </button>
                {WALLPAPERS.map((wp, i) => (
                  <button key={wp.name} aria-label={`Lock screen ${wp.name}`} onClick={() => setLockWallpaper(i)} className={`overflow-hidden rounded-lg text-left ring-2 transition ${lockWallpaper === i ? 'ring-[var(--accent)]' : 'ring-transparent hover:ring-black/25'}`}>
                    <span className="relative block h-[52px]" style={{ background: wp.base }}>
                      <span className="absolute -right-4 -top-6 h-20 w-20 rounded-full opacity-70 blur-lg" style={{ background: wp.blobs[0] }} />
                      {lockWallpaper === i && <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)] text-white"><Check size={12} /></span>}
                    </span>
                    <span className={`block px-2 py-1.5 text-[11px] font-medium ${dark ? 'bg-white/8' : 'bg-white'}`}>{wp.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <h3 className="mb-1 mt-7 text-[14px] font-semibold">Choose your mode</h3>
            <p className="mb-3 text-[12.5px] opacity-65">
              Your PC is currently in <b>{systemDark ? 'Dark' : 'Light'} mode</b> — with System selected, this desktop follows it automatically.
            </p>
            <div className="grid grid-cols-3 gap-3 max-[640px]:grid-cols-1">
              {[
                ['system', 'System', systemDark ? 'bg-zinc-800 text-zinc-100' : 'bg-zinc-100 text-zinc-800', 'Recommended · follows your PC'],
                ['light', 'Light', 'bg-zinc-100 text-zinc-800', 'Always light'],
                ['dark', 'Dark', 'bg-zinc-800 text-zinc-100', 'Always dark'],
              ].map(([value, label, cls, note]) => (
                <button key={value} onClick={() => setThemePref(value)} className={`rounded-lg p-4 text-left ring-2 transition ${cls} ${themePref === value ? 'ring-[var(--accent)]' : 'ring-black/10'}`}>
                  <span className="flex items-center justify-between font-medium">{label} {themePref === value && <Check size={16} className="text-[var(--accent)]" />}</span>
                  <span className="mt-0.5 block text-[11px] opacity-65">{note}</span>
                  <span className="mt-3 block h-2.5 w-2/3 rounded bg-current opacity-25" />
                  <span className="mt-2 block h-2.5 w-1/2 rounded bg-current opacity-15" />
                </button>
              ))}
            </div>

            <h3 className="mb-3 mt-7 text-[14px] font-semibold">Accent colour</h3>
            <div className="flex flex-wrap gap-2.5">
              {accents.map((c) => (
                <button key={c} onClick={() => setAccent(c)} aria-label={`Accent ${c}`} className={`grid h-10 w-10 place-items-center rounded-md shadow-sm ring-2 transition ${accent === c ? 'ring-offset-2 ring-zinc-500' : 'ring-transparent hover:scale-105'}`} style={{ background: c }}>
                  {accent === c && <Check size={17} className="text-white" />}
                </button>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-2 text-[12.5px] opacity-60"><Shield size={14} /> Personalization is stored only in this browser session — nothing is tracked.</p>
          </>
        )}
      </div>
    </div>
  )
}

function RecycleApp({ dark, openApp }) {
  const [items, setItems] = useState([
    { name: 'old-portfolio-v1.html', size: '48 KB' },
    { name: 'generic-template.zip', size: '2.1 MB' },
    { name: 'boring-cv-design.pdf', size: '310 KB' },
  ])
  const [recycleStatus, setRecycleStatus] = useState('')
  const emptied = items.length === 0
  return (
    <div className="p-6 max-[700px]:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionTitle sub={emptied ? 'Recycle Bin is empty.' : `${items.length} items — old versions, replaced by this desktop.`}>Recycle Bin</SectionTitle>
        {!emptied && (
          <button onClick={() => { setItems([]); setRecycleStatus('Recycle Bin emptied') }} className={`mb-4 inline-flex items-center gap-2 rounded-md px-4 py-2 text-[13px] font-medium ring-1 ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}>
            <Trash2 size={15} /> Empty Recycle Bin
          </button>
        )}
      </div>
      {recycleStatus && <p className="mb-3 text-[13px] font-medium text-[var(--accent)]">{recycleStatus}</p>}
      {items.length ? (
        <div className="grid grid-cols-3 gap-3 max-[640px]:grid-cols-1">
          {items.map((item) => (
            <Card key={item.name} dark={dark} className="flex items-center gap-3.5 p-4 opacity-80">
              <FileText size={30} className="shrink-0 text-zinc-400" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium line-through decoration-zinc-400">{item.name}</span>
                <span className="text-[11.5px] opacity-60">{item.size}</span>
              </span>
              <button
                onClick={() => { setItems((prev) => prev.filter((i) => i.name !== item.name)); setRecycleStatus(`${item.name} restored`) }}
                className={`shrink-0 rounded-md px-2.5 py-1.5 text-[12px] font-medium ring-1 ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}
              >
                Restore
              </button>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-14 text-center">
          <Trash2 size={64} className="text-sky-400" strokeWidth={1.2} />
          <p className="mt-4 text-[15px] font-medium">Nothing here — this portfolio is the keeper.</p>
          <button onClick={() => openApp('about')} className="mt-4 rounded-md bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white hover:brightness-90">Back to About Me</button>
        </div>
      )}
    </div>
  )
}

function CopilotApp({ dark, openApp, payload }) {
  const [tab, setTab] = useState(payload === 'chat' ? 'chat' : 'ai')
  useEffect(() => { if (payload === 'chat') setTab('chat') }, [payload])
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi, I'm Copilot for ShohrabOS — a real AI that knows Shohrab's work. Ask me about his projects, skills, prices, or how to hire him." },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)
  useEffect(() => { scrollRef.current?.scrollTo({ top: 999999, behavior: 'smooth' }) }, [messages, typing])

  const ruleAnswer = (q) => {
    const t = q.toLowerCase()
    if (t.includes('project') || t.includes('work') || t.includes('portfolio')) return { text: 'Shohrab has 8 featured projects: INFINISOFT, WagScout AI booking, Reelora automation, HOMAM e-commerce, BoltArc (Rust), CaptionForge, Kodmora LMS and AgencyOps API.', action: 'projects' }
    if (t.includes('skill') || t.includes('stack') || t.includes('tech')) return { text: 'Top skills: Next.js, React, Node.js and TypeScript — plus Laravel, Rust, Shopify, PostgreSQL, MongoDB and AI automation. The VS Code app shows the full list.', action: 'vscode' }
    if (t.includes('price') || t.includes('cost') || t.includes('charge')) return { text: 'Websites start at $499, Shopify stores at $699, custom web apps at $999, and the AI booking agent is $499 + $149/month. Final quote comes after a short discovery chat.', action: 'store' }
    if (t.includes('hire') || t.includes('contact') || t.includes('email')) return { text: `You can reach Shohrab on LinkedIn (${LINKS.linkedin}) or by email at ${LINKS.email}.`, action: 'mail' }
    if (t.includes('experience') || t.includes('year')) return { text: '9+ years: INFINISOFT TECHNOLOGY since 2024, CodeThinker 2022–2024, DIPTI 2017–2022, with a BSc in CSE from Bangladesh University.', action: 'experience' }
    if (t.includes('hello') || t.includes('hi')) return { text: 'Hello! Want to see projects, check prices, or hire Shohrab for your next build?' }
    return { text: "I can help with projects, skills, prices, experience and hiring. Try one of the suggestions below — or open the Start menu to explore the desktop." }
  }
  const actionFor = (q, text) => {
    const t = `${q} ${text}`.toLowerCase()
    if (/project|wagscout|reelora|homam|boltarc|kodmora|captionforge|agencyops/.test(t)) return 'projects'
    if (/price|cost|\$499|\$699|\$999|service|shopify store|website cost/.test(t)) return 'store'
    if (/hire|contact|email|linkedin|book a call/.test(t)) return 'mail'
    if (/skill|stack|next\.js|react|node|rust|laravel|typescript/.test(t)) return 'vscode'
    if (/experience|years|career|infinisoft technology since|codethinker|dipti/.test(t)) return 'experience'
    if (/resume|cv/.test(t)) return 'resume'
    return null
  }
  const askAI = async (q, history) => {
    const system = [
      'You are Copilot, the friendly AI assistant inside ShohrabOS, the portfolio desktop of Md. Shohrab Hossain.',
      'Answer ONLY questions about Shohrab, his work, skills, projects, services, prices and hiring. If asked anything else, politely redirect to those topics in one sentence.',
      'Facts: Full-Stack Engineer & Tech Entrepreneur at INFINISOFT TECHNOLOGY (infinisoftech.com), Bangladesh, remote worldwide, 9+ years (INFINISOFT Jun 2024–present, CodeThinker Jan 2022–Mar 2024, DIPTI 2017–2022, BSc CSE Bangladesh University 2014–2017).',
      'Skills: Next.js, React, TypeScript, Tailwind, React Native, Node.js, Express, Laravel, Rust, PostgreSQL, MongoDB, Supabase, Shopify, SEO, AI automation.',
      'Projects: INFINISOFT TECHNOLOGY (agency, from $499), WagScout (AI booking agent for pet groomers), Reelora (content automation), HOMAM (homam.shop e-commerce), BoltArc (Rust Windows archive tool), CaptionForge Studio (offline subtitle app), Kodmora LMS (kodmora.vercel.app), AgencyOps API (Node/Mongo, 22/22 tests).',
      'Prices: Business Website from $499, Shopify Store from $699, Custom Web App from $999, AI Booking Agent $499 + $149/month. Final quote after a discovery chat.',
      `Contact: email ${LINKS.email}, LinkedIn ${LINKS.linkedin}, GitHub ${LINKS.github}, website ${LINKS.site}.`,
      'Be concise (under 90 words), warm and specific. Never invent clients, testimonials or numbers not listed here.',
    ].join(' ')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 25000)
    try {
      const res = await fetch('https://text.pollinations.ai/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'openai',
          messages: [
            { role: 'system', content: system },
            ...history.slice(-6).map((m) => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text })),
            { role: 'user', content: q },
          ],
        }),
        signal: controller.signal,
      })
      if (!res.ok) throw new Error('ai http ' + res.status)
      const text = (await res.text()).trim()
      if (!text || text.length < 2) throw new Error('ai empty')
      return text.replace(/^["']|["']$/g, '')
    } finally {
      clearTimeout(timer)
    }
  }
  const send = async (text) => {
    const q = (text || input).trim().slice(0, 300)
    if (!q || typing) return
    setInput('')
    const history = messages
    setMessages((m) => [...m, { from: 'user', text: q }])
    setTyping(true)
    trackEvent('copilot_ask')
    try {
      const aiText = await askAI(q, history)
      setMessages((m) => [...m, { from: 'bot', text: aiText, action: actionFor(q, aiText), ai: true }])
    } catch {
      const reply = ruleAnswer(q)
      setMessages((m) => [...m, { from: 'bot', text: reply.text, action: reply.action }])
    } finally {
      setTyping(false)
    }
  }
  const tabBar = (
    <div className="flex gap-1.5 px-6 pt-4" role="group" aria-label="Copilot tabs">
      {[['ai', 'AI Copilot'], ['chat', 'Chat with Shohrab']].map(([id, label]) => (
        <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}
          className={`rounded-full px-4 py-2 text-[13px] font-semibold ring-1 transition ${tab === id ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-zinc-50 ring-black/10 hover:bg-zinc-100'}`}>{label}</button>
      ))}
    </div>
  )
  if (tab === 'chat') {
    return (
      <div className="flex h-full min-h-[480px] flex-col">
        {tabBar}
        <div className="min-h-0 flex-1"><ChatPanel dark={dark} /></div>
      </div>
    )
  }
  return (
    <div className="flex h-full min-h-[480px] flex-col">
      {tabBar}
      <div className="flex items-center gap-3 px-6 pt-4">
        <AppGlyph app="copilot" size={38} />
        <div>
          <div className="flex items-center gap-2 text-[18px] font-semibold">Copilot <span className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Real AI</span></div>
          <div className="text-[12px] opacity-60">Ask anything about Shohrab — AI answers may be imperfect</div>
        </div>
      </div>
      <div ref={scrollRef} className="thin-scroll mx-auto w-full max-w-2xl flex-1 space-y-4 overflow-auto px-6 py-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
            {m.from === 'bot' ? <AppGlyph app="copilot" size={30} /> : <img src={shohrabPhoto} alt="" className="h-[30px] w-[30px] rounded-full object-cover" />}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${m.from === 'user' ? 'rounded-tr-md bg-[var(--accent)] text-white' : dark ? 'rounded-tl-md bg-white/10' : 'rounded-tl-md bg-white shadow-sm ring-1 ring-black/[.06]'}`}>
              <span className="whitespace-pre-wrap">{m.text}</span>
              {m.action && APPS[m.action] && (
                <button onClick={() => openApp(m.action)} className="mt-2.5 flex items-center gap-2 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[12.5px] font-medium text-white shadow-sm transition hover:brightness-90">
                  <AppGlyph app={m.action} size={16} /> Open {APPS[m.action].title}
                </button>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div data-testid="copilot-typing" className="flex gap-3">
            <AppGlyph app="copilot" size={30} />
            <div className={`flex items-center gap-1.5 rounded-2xl rounded-tl-md px-4 py-3.5 ${dark ? 'bg-white/10' : 'bg-white shadow-sm ring-1 ring-black/[.06]'}`} aria-label="Copilot is typing">
              <span className="typing-dot" /><span className="typing-dot" style={{ animationDelay: '.15s' }} /><span className="typing-dot" style={{ animationDelay: '.3s' }} />
            </div>
          </div>
        )}
      </div>
      <div className="mx-auto w-full max-w-2xl px-6 pb-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {['Show me projects', 'What are his skills?', 'How much does a website cost?', 'How do I hire him?'].map((q) => (
            <button key={q} onClick={() => send(q)} disabled={typing} className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium ring-1 transition disabled:opacity-50 ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}>{q}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send() }} className={`flex items-center gap-2 rounded-full p-1.5 pl-5 shadow-md ring-1 ${dark ? 'bg-zinc-800 ring-white/15' : 'bg-white ring-black/10'}`}>
          <input value={input} maxLength={300} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything about Shohrab…" aria-label="Ask Copilot" className="w-full bg-transparent text-[14px] outline-none placeholder:opacity-55" />
          <span className="hidden shrink-0 text-[11px] opacity-45 sm:block">{input.length}/300</span>
          <button aria-label="Send" disabled={typing} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-white hover:brightness-90 disabled:opacity-50"><Send size={16} /></button>
        </form>
        <p className="mt-2 text-center text-[11px] opacity-50">Powered by a free AI model with Shohrab's portfolio facts · answers may be imperfect</p>
      </div>
    </div>
  )
}

function CalculatorApp({ dark }) {
  const [display, setDisplay] = useState('0')
  const [acc, setAcc] = useState(null)
  const [op, setOp] = useState(null)
  const [fresh, setFresh] = useState(true)
  const calc = (a, b, o) => (o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : o === '÷' ? (b === 0 ? NaN : a / b) : b)
  const press = (key) => {
    if (/[0-9.]/.test(key)) {
      if (fresh) { setDisplay(key === '.' ? '0.' : key); setFresh(false) }
      else if (display.replace('-', '').replace('.', '').length < 14) setDisplay(display === '0' && key !== '.' ? key : display + key)
    } else if (key === 'C') { setDisplay('0'); setAcc(null); setOp(null); setFresh(true) }
    else if (key === '⌫') setDisplay(display.length > 1 ? display.slice(0, -1) : '0')
    else if (key === '±') setDisplay(String(-parseFloat(display) || 0))
    else if (key === '%') setDisplay(String((parseFloat(display) || 0) / 100))
    else if (key === '=') {
      if (acc !== null && op) { setDisplay(String(Math.round(calc(acc, parseFloat(display), op) * 1e10) / 1e10)); setAcc(null); setOp(null); setFresh(true) }
    } else {
      const value = parseFloat(display) || 0
      if (acc !== null && op && !fresh) { const r = calc(acc, value, op); setAcc(r); setDisplay(String(r)) }
      else setAcc(value)
      setOp(key); setFresh(true)
    }
  }
  const keys = ['%', 'C', '⌫', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '±', '0', '.', '=']
  return (
    <div className="flex h-full min-h-[480px] flex-col p-4">
      <div className="flex items-center gap-2.5 px-1 pt-1">
        <img src={shohrabPhoto} alt="Md. Shohrab Hossain" className="h-9 w-9 rounded-full object-cover ring-2 ring-[var(--accent)]/50" />
        <span className="leading-tight">
          <span className="block text-[13px] font-semibold">Standard</span>
          <span className="block text-[11px] opacity-60">ShohrabOS Calculator · INFINISOFT</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col items-end justify-end px-2 pb-4">
        <div className="text-[13px] opacity-55">{acc !== null && op ? `${acc} ${op}` : ''}</div>
        <div className="max-w-full truncate text-[52px] font-semibold leading-tight">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {keys.map((key) => (
          <button
            key={key}
            onClick={() => press(key)}
            className={`h-[58px] rounded-md text-[17px] font-medium transition active:scale-[.97] ${
              key === '=' ? 'bg-[var(--accent)] text-white hover:brightness-90'
              : ['÷', '×', '−', '+'].includes(key) ? (dark ? 'bg-white/14 hover:bg-white/20' : 'bg-black/[.07] hover:bg-black/[.11]')
              : /[0-9.]/.test(key) ? (dark ? 'bg-white/[.07] hover:bg-white/12' : 'bg-white shadow-sm ring-1 ring-black/[.05] hover:bg-zinc-50')
              : (dark ? 'bg-white/10 hover:bg-white/16' : 'bg-black/[.045] hover:bg-black/[.08]')
            }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  )
}

function NotepadApp({ dark }) {
  const [text, setText] = useState(() => localStorage.getItem('shohrabos-notepad') || 'Welcome to ShohrabOS Notepad.\n\nType here — your note saves automatically in this browser.\n\nIdeas for my next project with Shohrab:\n- ')
  const save = (value) => { setText(value); localStorage.setItem('shohrabos-notepad', value) }
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    const a = document.createElement('a'); a.href = url; a.download = 'Untitled.txt'; a.click(); URL.revokeObjectURL(url)
  }
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  return (
    <div className="flex h-full min-h-[440px] flex-col">
      <div className={`flex items-center gap-1 border-b px-3 py-1.5 text-[13px] ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
        <button onClick={() => save('')} className={`rounded-md px-3 py-1.5 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/[.05]'}`}>New</button>
        <button onClick={download} className={`rounded-md px-3 py-1.5 ${dark ? 'hover:bg-white/10' : 'hover:bg-black/[.05]'}`}>Save as .txt</button>
        <span className="ml-auto text-[12px] opacity-55">Saved automatically</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => save(e.target.value)}
        spellCheck="false"
        className={`thin-scroll flex-1 resize-none p-5 font-mono text-[14px] leading-relaxed outline-none ${dark ? 'bg-transparent text-zinc-100' : 'bg-white/60 text-zinc-900'}`}
        placeholder="Start typing…"
      />
      <div className={`flex gap-5 border-t px-4 py-1.5 text-[11.5px] opacity-65 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
        <span>{words} words</span><span>{text.length} characters</span><span className="ml-auto">UTF-8</span>
      </div>
    </div>
  )
}

function PaintApp({ dark }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const [color, setColor] = useState('#0067c0')
  const [size, setSize] = useState(5)
  const [tool, setTool] = useState('pen')
  const shapeStart = useRef(null)
  const snapshot = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  }, [])
  const pos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: (e.clientX - rect.left) * (canvasRef.current.width / rect.width), y: (e.clientY - rect.top) * (canvasRef.current.height / rect.height) }
  }
  const start = (e) => {
    drawing.current = true
    const p = pos(e)
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (tool === 'fill') {
      ctx.fillStyle = color
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      drawing.current = false
      return
    }
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color
    ctx.lineWidth = tool === 'eraser' ? size * 3 : size
    if (tool === 'pen' || tool === 'eraser') { ctx.beginPath(); ctx.moveTo(p.x, p.y) }
    else {
      shapeStart.current = p
      snapshot.current = ctx.getImageData(0, 0, canvas.width, canvas.height)
    }
  }
  const move = (e) => {
    if (!drawing.current) return
    const p = pos(e)
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (tool === 'pen' || tool === 'eraser') { ctx.lineTo(p.x, p.y); ctx.stroke(); return }
    if (!shapeStart.current || !snapshot.current) return
    ctx.putImageData(snapshot.current, 0, 0)
    ctx.strokeStyle = color
    ctx.lineWidth = size
    const a = shapeStart.current
    ctx.beginPath()
    if (tool === 'line') { ctx.moveTo(a.x, a.y); ctx.lineTo(p.x, p.y) }
    else if (tool === 'rect') ctx.rect(a.x, a.y, p.x - a.x, p.y - a.y)
    else if (tool === 'circle') ctx.ellipse((a.x + p.x) / 2, (a.y + p.y) / 2, Math.abs(p.x - a.x) / 2, Math.abs(p.y - a.y) / 2, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
  const clear = () => { const c = canvasRef.current; const ctx = c.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height) }
  const download = () => { const a = document.createElement('a'); a.href = canvasRef.current.toDataURL('image/png'); a.download = 'painting.png'; a.click() }
  const colors = ['#000000', '#e81123', '#ff8c00', '#ffb900', '#107c10', '#0078d4', '#8764b8', '#e3008c', '#ffffff']
  return (
    <div className="flex h-full min-h-[500px] flex-col">
      <div className={`flex flex-wrap items-center gap-3 border-b px-4 py-2.5 ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
        <div className="flex gap-1.5">
          {colors.map((c) => (
            <button key={c} aria-label={`Colour ${c}`} onClick={() => setColor(c)} className={`h-7 w-7 rounded-full ring-2 transition ${color === c ? 'ring-[var(--accent)] scale-110' : 'ring-black/15'}`} style={{ background: c }} />
          ))}
        </div>
        <div className="flex gap-1">
          {[['pen', 'Pen', Pencil], ['eraser', 'Eraser', Eraser], ['line', 'Line', Minus], ['rect', 'Rectangle', Square], ['circle', 'Circle', CircleIcon], ['fill', 'Fill canvas', PaintBucket]].map(([id, label, Icon]) => (
            <button
              key={id} title={label} aria-label={label} onClick={() => setTool(id)}
              className={`grid h-8 w-8 place-items-center rounded-md transition ${tool === id ? 'bg-[var(--accent)] text-white' : dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[12.5px] opacity-75">Brush
          <input type="range" min="2" max="24" value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-24" />
        </label>
        <div className="ml-auto flex gap-2">
          <button onClick={clear} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] ring-1 ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}><Eraser size={14} /> Clear</button>
          <button onClick={download} className="flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-[13px] font-medium text-white hover:brightness-90"><Download size={14} /> Save PNG</button>
        </div>
      </div>
      <div className={`flex-1 overflow-auto p-4 ${dark ? 'bg-black/30' : 'bg-zinc-200/70'}`}>
        <canvas
          ref={canvasRef} width={1100} height={640}
          onPointerDown={start} onPointerMove={move} style={{ touchAction: 'none' }}
          onPointerUp={() => { drawing.current = false }} onPointerLeave={() => { drawing.current = false }}
          className="mx-auto block h-auto w-full max-w-[980px] cursor-crosshair touch-none rounded-sm bg-white shadow-lg"
        />
      </div>
    </div>
  )
}

function PhotosApp({ dark }) {
  const [items, setItems] = useState(() => [
    { name: 'shohrab-profile.jpg', kind: 'photo' },
    ...PROJECTS.map((p) => ({ name: `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`, kind: 'project', project: p })),
  ])
  const [selected, setSelected] = useState(items[0])
  const [favorites, setFavorites] = useState(() => new Set(['shohrab-profile.jpg']))
  const [photoStatus, setPhotoStatus] = useState('')
  const [zoom, setZoom] = useState(1)
  const sharePhoto = async () => {
    if (window.__shohrabCopy) await window.__shohrabCopy(window.location.href, 'Photo link copied')
    setPhotoStatus(`Link to ${selected.name} copied`)
  }
  const deletePhoto = () => {
    const next = items.filter((i) => i.name !== selected.name)
    setItems(next)
    if (next.length) setSelected(next[0])
    setPhotoStatus(`${selected.name} deleted`)
  }
  return (
    <div className="flex h-full min-h-[480px]">
      <div className="thin-scroll w-[240px] shrink-0 overflow-auto p-4 max-[700px]:hidden">
        <div className="mb-3 text-[13px] font-semibold">Gallery</div>
        <div className="grid grid-cols-2 gap-2">
          {items.map((item) => (
            <button key={item.name} onClick={() => setSelected(item)} className={`overflow-hidden rounded-lg ring-2 transition ${selected.name === item.name ? 'ring-[var(--accent)]' : 'ring-transparent hover:ring-black/20'}`}>
              {item.kind === 'photo'
                ? <img src={shohrabPhoto} alt="" className="aspect-square w-full object-cover" />
                : <span className={`grid aspect-square w-full place-items-center bg-gradient-to-br ${item.project.color} text-white`}><Briefcase size={26} /></span>}
            </button>
          ))}
        </div>
      </div>
      <div className={`flex min-w-0 flex-1 flex-col ${dark ? 'bg-black/35' : 'bg-zinc-200/70'}`}>
        <div className="flex items-center justify-between px-5 py-3 text-[13px]">
          <span className="min-w-0">
            <span className="block truncate font-medium">{selected.name}</span>
            {photoStatus && <span className="block truncate text-[11.5px] font-medium text-[var(--accent)]">{photoStatus}</span>}
          </span>
          <span className="flex shrink-0 gap-1">
            <button aria-label="Share photo" title="Share" onClick={sharePhoto} className={`rounded-md p-2 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><Share2 size={16} /></button>
            <button
              aria-label="Favorite photo" title="Favorite"
              onClick={() => setFavorites((prev) => { const next = new Set(prev); if (next.has(selected.name)) next.delete(selected.name); else next.add(selected.name); return next })}
              className={`rounded-md p-2 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}
            >
              <Star size={16} className={favorites.has(selected.name) ? 'fill-amber-400 text-amber-400' : ''} />
            </button>
            <button aria-label="Delete photo" title="Delete" onClick={deletePhoto} className={`rounded-md p-2 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><Trash2 size={16} /></button>
            <span className={`mx-1 h-5 w-px self-center ${dark ? 'bg-white/20' : 'bg-black/15'}`} />
            <button aria-label="Zoom out" title="Zoom out" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))} className={`rounded-md p-2 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><Minus size={16} /></button>
            <span className="self-center text-[11.5px] tabular-nums opacity-70">{Math.round(zoom * 100)}%</span>
            <button aria-label="Zoom in" title="Zoom in" onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))} className={`rounded-md p-2 ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.06]'}`}><Plus size={16} /></button>
          </span>
        </div>
        <div className="relative grid flex-1 place-items-center overflow-auto p-6">
          <button
            aria-label="Previous photo" title="Previous"
            onClick={() => { const i = items.findIndex((x) => x.name === selected.name); setSelected(items[(i - 1 + items.length) % items.length]); setZoom(1) }}
            className={`absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full shadow-lg backdrop-blur ${dark ? 'bg-black/45 text-white hover:bg-black/65' : 'bg-white/80 hover:bg-white'}`}
          >
            <ArrowLeft size={17} />
          </button>
          <button
            aria-label="Next photo" title="Next"
            onClick={() => { const i = items.findIndex((x) => x.name === selected.name); setSelected(items[(i + 1) % items.length]); setZoom(1) }}
            className={`absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full shadow-lg backdrop-blur ${dark ? 'bg-black/45 text-white hover:bg-black/65' : 'bg-white/80 hover:bg-white'}`}
          >
            <ArrowRight size={17} />
          </button>
          {selected.kind === 'photo'
            ? <img src={shohrabPhoto} alt="Md. Shohrab Hossain" className="max-h-[460px] rounded-lg shadow-2xl transition-transform" style={{ transform: `scale(${zoom})` }} />
            : (
              <div className={`grid aspect-[16/10] w-full max-w-[640px] place-items-center rounded-lg bg-gradient-to-br ${selected.project.color} p-8 text-center text-white shadow-2xl`}>
                <div>
                  <div className="text-[12px] font-medium uppercase tracking-widest text-white/85">{selected.project.tag}</div>
                  <div className="mt-2 text-[30px] font-bold leading-tight">{selected.project.name}</div>
                  <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-white/90">{selected.project.desc}</p>
                </div>
              </div>
            )}
        </div>
        <div className="thin-scroll flex gap-2 overflow-x-auto px-5 pb-4 md:hidden">
          {items.map((item) => (
            <button key={item.name} onClick={() => setSelected(item)} className={`shrink-0 overflow-hidden rounded-md ring-2 ${selected.name === item.name ? 'ring-[var(--accent)]' : 'ring-transparent'}`}>
              {item.kind === 'photo'
                ? <img src={shohrabPhoto} alt="" className="h-14 w-14 object-cover" />
                : <span className={`grid h-14 w-14 place-items-center bg-gradient-to-br ${item.project.color} text-white`}><Briefcase size={20} /></span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ClockApp({ dark }) {
  const now = useClock()
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)
  const [timerMin, setTimerMin] = useState(5)
  const [timerLeft, setTimerLeft] = useState(null)
  const [timerRunning, setTimerRunning] = useState(false)
  useEffect(() => {
    if (!timerRunning || timerLeft === null) return
    if (timerLeft <= 0) { setTimerRunning(false); return }
    const t = setTimeout(() => setTimerLeft((v) => Math.max(0, v - 1)), 1000)
    return () => clearTimeout(t)
  }, [timerRunning, timerLeft])
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setElapsed((e) => e + 10), 10)
    return () => clearInterval(t)
  }, [running])
  const zones = [['Dhaka', 'Asia/Dhaka'], ['London', 'Europe/London'], ['New York', 'America/New_York'], ['Dubai', 'Asia/Dubai'], ['Singapore', 'Asia/Singapore'], ['Sydney', 'Australia/Sydney']]
  const mm = String(Math.floor(elapsed / 60000)).padStart(2, '0')
  const ss = String(Math.floor((elapsed % 60000) / 1000)).padStart(2, '0')
  const cs = String(Math.floor((elapsed % 1000) / 10)).padStart(2, '0')
  return (
    <div className="p-6 max-[700px]:p-4">
      <SectionTitle sub="World clock and stopwatch — Shohrab works across time zones.">Clock</SectionTitle>
      <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
        <Card dark={dark} className="p-6 text-center">
          <div className="text-[13px] font-medium opacity-65">Dhaka, Bangladesh</div>
          <div className="mt-1 text-[54px] font-semibold leading-none">{fmtTime(now)}</div>
          <div className="mt-2 text-[13px] opacity-65">{fmtLong(now)}</div>
        </Card>
        <Card dark={dark} className="p-6 text-center">
          <div className="text-[13px] font-medium opacity-65">Stopwatch</div>
          <div className="mt-1 font-mono text-[44px] font-semibold leading-none">{mm}:{ss}.{cs}</div>
          <div className="mt-4 flex justify-center gap-2">
            <button onClick={() => setRunning(!running)} className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-[13px] font-medium text-white hover:brightness-90">{running ? 'Pause' : 'Start'}</button>
            <button onClick={() => { setRunning(false); setElapsed(0) }} className={`rounded-md px-4 py-1.5 text-[13px] ring-1 ${dark ? 'bg-white/8 ring-white/15' : 'bg-white ring-black/10'}`}>Reset</button>
          </div>
        </Card>
      </div>
      <Card dark={dark} className="mt-4 flex flex-wrap items-center gap-4 p-5">
        <div>
          <div className="text-[13px] font-medium opacity-65">Timer</div>
          <div className="font-mono text-[34px] font-semibold leading-none">
            {timerLeft === null ? `${String(timerMin).padStart(2, '0')}:00` : `${String(Math.floor(timerLeft / 60)).padStart(2, '0')}:${String(timerLeft % 60).padStart(2, '0')}`}
          </div>
          {timerLeft === 0 && <div className="mt-1 text-[13px] font-semibold text-[var(--accent)]">Time's up!</div>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[1, 5, 10, 25].map((m) => (
            <button key={m} onClick={() => { setTimerMin(m); setTimerLeft(null); setTimerRunning(false) }} className={`rounded-full px-3 py-1 text-[12.5px] font-medium ring-1 transition ${timerMin === m && timerLeft === null ? 'bg-[var(--accent)] text-white ring-transparent' : dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}>
              {m} min
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => {
              if (timerLeft === null || timerLeft === 0) setTimerLeft(timerMin * 60)
              setTimerRunning(!timerRunning)
            }}
            className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-[13px] font-medium text-white hover:brightness-90"
          >
            {timerRunning ? 'Pause' : 'Start timer'}
          </button>
          <button onClick={() => { setTimerRunning(false); setTimerLeft(null) }} className={`rounded-md px-4 py-1.5 text-[13px] ring-1 ${dark ? 'bg-white/8 ring-white/15' : 'bg-white ring-black/10'}`}>Reset</button>
        </div>
      </Card>
      <div className="mt-4 grid grid-cols-3 gap-3 max-[700px]:grid-cols-2">
        {zones.map(([city, tz]) => (
          <Card key={city} dark={dark} className="p-4">
            <div className="flex items-center gap-1.5 text-[12.5px] font-medium opacity-65"><MapPin size={13} /> {city}</div>
            <div className="mt-1 text-[22px] font-semibold">{now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz })}</div>
            <div className="text-[11.5px] opacity-55">{now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: tz })}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function MinesweeperApp({ dark }) {
  const ROWS = 9
  const COLS = 9
  const MINES = 10
  const emptyBoard = () => Array.from({ length: ROWS * COLS }, () => ({ mine: false, revealed: false, flagged: false, count: 0 }))
  const [board, setBoard] = useState(emptyBoard)
  const [started, setStarted] = useState(false)
  const [status, setStatus] = useState('ready') // ready | playing | won | lost
  const [seconds, setSeconds] = useState(0)
  const [flagMode, setFlagMode] = useState(false)
  useEffect(() => {
    if (status !== 'playing') return
    const t = setInterval(() => setSeconds((s) => Math.min(999, s + 1)), 1000)
    return () => clearInterval(t)
  }, [status])
  const neighbors = (i) => {
    const r = Math.floor(i / COLS)
    const c = i % COLS
    const out = []
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue
      const nr = r + dr
      const nc = c + dc
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) out.push(nr * COLS + nc)
    }
    return out
  }
  const plant = (safeIdx) => {
    const cells = emptyBoard()
    const safe = new Set([safeIdx, ...neighbors(safeIdx)])
    let placed = 0
    while (placed < MINES) {
      const i = Math.floor(Math.random() * ROWS * COLS)
      if (safe.has(i) || cells[i].mine) continue
      cells[i].mine = true
      placed++
    }
    cells.forEach((cell, i) => { cell.count = neighbors(i).filter((n) => cells[n].mine).length })
    return cells
  }
  const reveal = (cells, start) => {
    const stack = [start]
    while (stack.length) {
      const i = stack.pop()
      if (cells[i].revealed || cells[i].flagged) continue
      cells[i] = { ...cells[i], revealed: true }
      if (!cells[i].mine && cells[i].count === 0) neighbors(i).forEach((n) => { if (!cells[n].revealed) stack.push(n) })
    }
    return cells
  }
  const clickCell = (i) => {
    if (flagMode) { flagCell({ preventDefault: () => {} }, i); return }
    if (status === 'won' || status === 'lost') return
    let cells = board.map((c) => ({ ...c }))
    if (!started) {
      cells = plant(i)
      setStarted(true)
      setStatus('playing')
      unlockAchievement('mines-played')
    }
    if (cells[i].flagged || cells[i].revealed) return
    if (cells[i].mine) {
      cells = cells.map((c) => (c.mine ? { ...c, revealed: true } : c))
      setBoard(cells)
      setStatus('lost')
      playFx('error')
      return
    }
    cells = reveal(cells, i)
    setBoard(cells)
    playFx('click')
    if (cells.filter((c) => c.revealed).length === ROWS * COLS - MINES) {
      setStatus('won')
      playFx('notify')
      unlockAchievement('mines-won')
    }
  }
  const flagCell = (e, i) => {
    e.preventDefault()
    if (status === 'won' || status === 'lost' || board[i].revealed) return
    setBoard((prev) => prev.map((c, j) => (j === i ? { ...c, flagged: !c.flagged } : c)))
    playFx('click')
  }
  const restart = () => {
    setBoard(emptyBoard())
    setStarted(false)
    setStatus('ready')
    setSeconds(0)
  }
  const flags = board.filter((c) => c.flagged).length
  const numColors = ['', 'text-blue-500', 'text-emerald-500', 'text-red-500', 'text-violet-500', 'text-amber-600', 'text-teal-500', 'text-pink-500', 'text-zinc-500']
  return (
    <div className="mx-auto max-w-[440px] p-5">
      <div className="flex items-center justify-between">
        <SectionTitle sub="9 × 9 · 10 mines · first click is always safe">Minesweeper</SectionTitle>
        <button aria-label="Restart game" onClick={restart} className="mb-4 flex items-center gap-2 rounded-md bg-[var(--accent)] px-3.5 py-2 text-[13px] font-medium text-white shadow-sm transition hover:brightness-90">
          <RotateCw size={15} /> Restart
        </button>
      </div>
      <div className={`flex items-center justify-between rounded-lg px-4 py-3 ring-1 ${dark ? 'bg-white/[.06] ring-white/10' : 'bg-white ring-black/[.06] shadow-sm'}`}>
        <span className="flex items-center gap-2 text-[14px] font-semibold"><Bomb size={17} className="text-red-500" /> {MINES - flags}</span>
        <span data-testid="minesweeper-status" className="text-[14px] font-semibold">
          {status === 'won' ? '🎉 You win!' : status === 'lost' ? '💥 Boom! Game over' : status === 'playing' ? 'Good luck…' : 'Click a tile to start'}
        </span>
        <span className="flex items-center gap-2 text-[14px] font-semibold"><Timer size={17} className="text-[var(--accent)]" /> {seconds}s</span>
      </div>
      <div className="mt-4 grid grid-cols-9 gap-1" onContextMenu={(e) => e.preventDefault()}>
        {board.map((cell, i) => (
          <button
            key={i}
            aria-label={`Cell ${Math.floor(i / COLS) + 1} ${i % COLS + 1}${cell.flagged ? ' flagged' : ''}${cell.revealed ? ' revealed' : ''}`}
            onClick={() => clickCell(i)}
            onContextMenu={(e) => flagCell(e, i)}
            className={`grid aspect-square place-items-center rounded-[5px] text-[15px] font-bold transition ${
              cell.revealed
                ? cell.mine
                  ? 'bg-red-500 text-white'
                  : dark ? 'bg-white/[.07]' : 'bg-black/[.05]'
                : dark ? 'bg-white/16 shadow-sm hover:bg-white/24' : 'bg-zinc-300 shadow-sm hover:bg-zinc-200'
            } ${cell.revealed && !cell.mine ? numColors[cell.count] : ''}`}
          >
            {cell.flagged && !cell.revealed ? '🚩' : cell.revealed ? (cell.mine ? '💣' : cell.count || '') : ''}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button aria-label="Flag mode" aria-pressed={flagMode} onClick={() => setFlagMode(!flagMode)}
          className={`flex items-center gap-2 rounded-md px-3.5 py-2 text-[13px] font-medium transition ${flagMode ? 'bg-[var(--accent)] text-white shadow' : dark ? 'bg-white/10 hover:bg-white/16' : 'bg-white ring-1 ring-black/10'}`}>
          <Flag size={15} /> Flag mode {flagMode ? 'on' : 'off'}
        </button>
        <p className="flex items-center gap-2 text-[12.5px] opacity-65">Tap reveals · right-click or Flag mode flags a mine.</p>
      </div>
    </div>
  )
}

function MapsApp({ dark }) {
  const places = [
    { name: 'Dhaka', label: 'Dhaka, Bangladesh', lat: 23.8103, lon: 90.4125 },
    { name: 'Gaibandha', label: 'Gaibandha, Bangladesh', lat: 25.3288, lon: 89.5433 },
    { name: 'INFINISOFT', label: 'INFINISOFT TECHNOLOGY · infinisoftech.com', lat: 23.7806, lon: 90.4074 },
  ]
  const [place, setPlace] = useState(places[0])
  const [span, setSpan] = useState(0.09)
  const bbox = `${place.lon - span},${place.lat - span * 0.62},${place.lon + span},${place.lat + span * 0.62}`
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${place.lat},${place.lon}`
  return (
    <div className="flex h-full min-h-[480px] flex-col">
      <div className={`flex flex-wrap items-center gap-2 border-b px-4 py-3 ${dark ? 'border-white/10 bg-white/[.03]' : 'border-black/[.07] bg-black/[.02]'}`}>
        <MapPin size={18} className="text-red-500" />
        <span className="mr-1 text-[14px] font-semibold">{place.label}</span>
        <span className="ml-auto flex flex-wrap items-center gap-1.5">
          {places.map((p) => (
            <button key={p.name} aria-label={`Map ${p.name}`} onClick={() => { setPlace(p); playFx('click') }}
              className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium transition ${place.name === p.name ? 'bg-[var(--accent)] text-white shadow' : dark ? 'bg-white/10 hover:bg-white/16' : 'bg-white ring-1 ring-black/10 hover:bg-zinc-50'}`}>
              {p.name}
            </button>
          ))}
          <button aria-label="Zoom in" onClick={() => setSpan((v) => Math.max(0.012, v / 1.7))} className={`grid h-8 w-8 place-items-center rounded-md text-[16px] font-bold ${dark ? 'bg-white/10 hover:bg-white/16' : 'bg-white ring-1 ring-black/10'}`}>+</button>
          <button aria-label="Zoom out" onClick={() => setSpan((v) => Math.min(0.6, v * 1.7))} className={`grid h-8 w-8 place-items-center rounded-md text-[16px] font-bold ${dark ? 'bg-white/10 hover:bg-white/16' : 'bg-white ring-1 ring-black/10'}`}>−</button>
          <a href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=13/${place.lat}/${place.lon}`} target="_blank" rel="noreferrer"
            className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-[12.5px] font-medium ${dark ? 'bg-white/10 hover:bg-white/16' : 'bg-white ring-1 ring-black/10'}`}>
            OpenStreetMap <ExternalLink size={13} />
          </a>
        </span>
      </div>
      <iframe title="Maps" src={src} className="min-h-0 w-full flex-1 border-0 bg-[#e8f0e3]" loading="lazy" />
      <div className={`flex flex-wrap items-center gap-2 border-t px-4 py-2.5 text-[12.5px] ${dark ? 'border-white/10' : 'border-black/[.07]'}`}>
        <span className="opacity-70">Shohrab works from Bangladesh, for clients worldwide.</span>
        <a href="https://www.google.com/maps/search/?api=1&query=Dhaka+Bangladesh" target="_blank" rel="noreferrer" className="ml-auto flex items-center gap-1 font-medium text-[var(--accent)]">
          Open in Google Maps <ExternalLink size={13} />
        </a>
      </div>
    </div>
  )
}

// ================= v1.4: Recruiter mode =================
function RecruiterMode({ dark, onToggleTheme, onEnterOS, copyWithToast }) {
  const dynContent = useContent()
  const rootRef = useRef(null)
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('.reveal') || []
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target) } })
    }, { threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  const bg = dark ? 'bg-[#0b0b14] text-zinc-100' : 'bg-[#faf7fc] text-zinc-900'
  const card = dark ? 'bg-white/[.05] ring-white/10' : 'bg-white ring-black/[.07] shadow-[0_10px_36px_rgba(120,40,160,.08)]'
  const muted = dark ? 'text-zinc-400' : 'text-zinc-600'
  return (
    <div ref={rootRef} data-testid="recruiter-mode" className={`recruiter-root thin-scroll relative h-full w-full overflow-y-auto overflow-x-hidden ${bg}`}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-pink-500/25 blur-3xl" />
        <div className="absolute -top-24 left-[-8%] h-[420px] w-[420px] rounded-full bg-purple-600/25 blur-3xl" />
      </div>
      <header className="no-print sticky top-0 z-20 backdrop-blur-xl" style={{ background: dark ? 'rgba(11,11,20,.72)' : 'rgba(250,247,252,.78)' }}>
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 font-bold text-white shadow">S</span>
          <span className="leading-tight">
            <span className="block text-[14px] font-bold">Md. Shohrab Hossain</span>
            <span className={`block text-[11px] ${muted}`}>INFINISOFT TECHNOLOGY</span>
          </span>
          <span className="ml-auto flex items-center gap-2">
            <button aria-label="Toggle theme" title="Toggle dark / light" onClick={onToggleTheme} className={`grid h-9 w-9 place-items-center rounded-full ring-1 transition ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button onClick={() => window.print()} className={`hidden items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium ring-1 transition sm:flex ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}>
              <Printer size={15} /> Print résumé
            </button>
            <button onClick={onEnterOS} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-[13px] font-semibold text-white shadow-lg shadow-purple-600/25 transition hover:brightness-110">
              <Monitor size={15} /> Enter ShohrabOS
            </button>
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-20">
        <section className="grid items-center gap-10 pb-14 pt-12 md:grid-cols-[1.25fr_.75fr] md:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3.5 py-1.5 text-[12.5px] font-semibold text-emerald-600 ring-1 ring-emerald-500/25">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Available for new projects
            </span>
            <h1 className="mt-5 text-[clamp(38px,6vw,64px)] font-extrabold leading-[1.04] tracking-tight">
              I build software that <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 bg-clip-text text-transparent">grows revenue</span>, not just websites.
            </h1>
            <p className={`mt-5 max-w-xl text-[17px] leading-relaxed ${muted}`}>
              Md. Shohrab Hossain — Full-Stack Engineer at INFINISOFT TECHNOLOGY, Bangladesh, working worldwide.
              9+ years shipping e-commerce, AI automation, web apps and desktop tools. This portfolio is itself a
              working Windows 11 / macOS desktop — every click functional.
            </p>
            <div className="no-print mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${LINKS.email}?subject=Project%20enquiry%20—%20ShohrabOS`} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-[15px] font-semibold text-white shadow-lg shadow-purple-600/30 transition hover:brightness-110">
                <Mail size={17} /> Hire me — from $499
              </a>
              <button onClick={onEnterOS} className={`flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold ring-1 transition ${dark ? 'bg-white/8 ring-white/15 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}>
                <Play size={16} /> Try the live desktop
              </button>
            </div>
            <div className="mt-9 grid max-w-lg grid-cols-4 gap-3 max-[560px]:grid-cols-2">
              {[['9+', 'Years'], ['8', 'Featured projects'], ['23', 'Working apps here'], ['$499', 'Projects from']].map(([n, l]) => (
                <div key={l}>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-[28px] font-extrabold text-transparent">{n}</div>
                  <div className={`text-[12px] ${muted}`}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-pink-500 to-purple-600 opacity-30 blur-2xl" aria-hidden="true" />
            <img src={shohrabPhoto} alt="Md. Shohrab Hossain" className="relative aspect-[4/5] w-full rounded-[28px] object-cover shadow-2xl ring-1 ring-black/10" />
            <div className={`absolute -bottom-5 left-1/2 flex w-[92%] -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-3 ring-1 backdrop-blur-xl ${dark ? 'bg-zinc-900/85 ring-white/12' : 'bg-white/90 ring-black/[.07] shadow-xl'}`}>
              <BadgeCheck size={22} className="shrink-0 text-pink-500" />
              <span className="text-[12.5px] leading-snug"><b>Full-Stack Engineer</b><br /><span className={muted}>Next.js · React · Node · Rust</span></span>
            </div>
          </div>
        </section>

        <section className="reveal py-10">
          <h2 className="text-[13px] font-bold uppercase tracking-[.18em] text-pink-500">Proof, not promises</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              [MousePointerClick, 'This site is the demo', 'A Windows 11 and macOS desktop in your browser — 23 working apps, a real Terminal, Snap Assist, Minesweeper and an AI Copilot. If it clicks, it works.'],
              [BadgeCheck, 'Tested like a product', 'Every release passes a full Playwright functional suite (desktop + mobile, human mouse paths) with zero console errors before it goes live.'],
              [Rocket, 'Outcome-first delivery', 'Premium branding, deployment and honest progress reporting on every project — sold on the business result, never a feature list.'],
            ].map(([Icon, title, desc]) => (
              <div key={title} className={`rounded-3xl p-6 ring-1 ${card}`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-600/25"><Icon size={22} /></span>
                <h3 className="mt-4 text-[17px] font-bold">{title}</h3>
                <p className={`mt-1.5 text-[14px] leading-relaxed ${muted}`}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reveal py-10">
          <h2 className="text-[13px] font-bold uppercase tracking-[.18em] text-pink-500">Skills</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((g) => (
              <div key={g.group} className={`rounded-3xl p-5 ring-1 ${card}`}>
                <h3 className="text-[15px] font-bold">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <span key={s} className={`rounded-full px-2.5 py-1 text-[12px] font-medium ring-1 ${dark ? 'bg-white/8 ring-white/10' : 'bg-purple-50 ring-purple-100'}`}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reveal py-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-[13px] font-bold uppercase tracking-[.18em] text-pink-500">Selected work</h2>
              <p className={`mt-2 text-[15px] ${muted}`}>Eight shipped products across agency, AI, commerce and desktop.</p>
            </div>
            <button onClick={onEnterOS} className="no-print flex items-center gap-1.5 text-[14px] font-semibold text-pink-500 hover:underline">Open in ShohrabOS <ArrowRight size={15} /></button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((p) => (
              <article key={p.name} className={`group flex flex-col overflow-hidden rounded-3xl ring-1 transition hover:-translate-y-1 ${card}`}>
                <div className={`relative h-28 bg-gradient-to-br ${p.color} p-4`}>
                  <span className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/20 blur-xl" aria-hidden="true" />
                  <Briefcase size={26} className="relative text-white drop-shadow" />
                  <span className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-wider text-white/90">{p.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[16px] font-bold leading-snug">{p.name}</h3>
                  <p className={`mt-1.5 flex-1 text-[13.5px] leading-relaxed ${muted}`}>{p.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => <span key={t} className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${dark ? 'bg-white/8 ring-white/10' : 'bg-zinc-100 ring-zinc-200'}`}>{t}</span>)}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-pink-500 hover:underline">
                      Visit live <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="reveal py-10">
          <h2 className="text-[13px] font-bold uppercase tracking-[.18em] text-pink-500">Services & honest prices</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.name} className={`flex flex-col rounded-3xl p-6 ring-1 ${card}`}>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow`}><s.icon size={22} /></span>
                <h3 className="mt-4 text-[16px] font-bold">{s.name}</h3>
                <div className="mt-1"><span className="text-[26px] font-extrabold">{{ 'Business Website': `$${dynContent.prices.website}`, 'Custom Web App': `$${dynContent.prices.webapp}`, 'Shopify Store': `$${dynContent.prices.shopify}`, 'AI Booking Agent': `$${dynContent.prices.agent}` }[s.name] || s.price}</span> <span className={`text-[12px] ${muted}`}>{s.name === 'AI Booking Agent' ? `+ $${dynContent.prices.agentMonthly}/mo` : s.unit}</span></div>
                <p className={`mt-2 flex-1 text-[13.5px] leading-relaxed ${muted}`}>{s.desc}</p>
                <a href={`mailto:${LINKS.email}?subject=${encodeURIComponent(s.name + ' enquiry')}`} className="no-print mt-5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-center text-[13.5px] font-semibold text-white shadow transition hover:brightness-110">Get started</a>
              </div>
            ))}
          </div>
          <p className={`mt-4 text-[13px] ${muted}`}>Final quote after a short discovery chat. Every project includes premium branding, deployment and support.</p>
        </section>

        <section className="reveal grid gap-10 py-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-[.18em] text-pink-500">Experience</h2>
            <div className={`relative ml-2 mt-6 space-y-6 border-l-2 pl-7 ${dark ? 'border-white/12' : 'border-purple-200'}`}>
              {JOBS.map((j) => (
                <div key={j.org} className="relative">
                  <span className="absolute -left-[37px] top-1 grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 ring-4 ring-pink-500/15">
                    <Briefcase size={10} className="text-white" />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-[16px] font-bold">{j.role}</h3>
                    <span className="rounded-full bg-pink-500/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-pink-500">{j.period}</span>
                  </div>
                  <div className={`text-[13.5px] font-medium ${muted}`}>{j.org}</div>
                  <p className={`mt-1 max-w-xl text-[14px] leading-relaxed ${muted}`}>{j.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`h-fit rounded-3xl p-6 ring-1 ${card}`}>
            <h2 className="text-[17px] font-bold">Let's build yours</h2>
            <p className={`mt-1.5 text-[14px] leading-relaxed ${muted}`}>Tell me the business problem — I'll reply personally with an honest plan and price.</p>
            <div className="no-print mt-5 space-y-2.5">
              <a href={`mailto:${LINKS.email}`} className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-[14px] font-semibold text-white shadow transition hover:brightness-110"><Mail size={17} /> {LINKS.email}</a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold ring-1 transition ${dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}><Linkedin size={17} /> LinkedIn profile</a>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold ring-1 transition ${dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}><Github size={17} /> GitHub · engsiam</a>
              <a href={LINKS.site} target="_blank" rel="noreferrer" className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold ring-1 transition ${dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}><Globe size={17} /> infinisoftech.com</a>
              <button onClick={() => copyWithToast && copyWithToast(`${SITE_URL}/?mode=recruiter`, 'Recruiter link copied')} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold ring-1 transition ${dark ? 'bg-white/8 ring-white/12 hover:bg-white/14' : 'bg-white ring-black/10 hover:bg-zinc-50'}`}><Share2 size={17} /> Copy this page's link</button>
            </div>
            <div className="no-print mt-5"><AvailabilityBadge dark={dark} /></div>
            <div className="no-print mt-4">
              <ContactForm dark={dark} />
            </div>
            <div className="no-print mt-4">
              <BookingPanel dark={dark} />
            </div>
            <div className="mt-6 flex items-center gap-4">
              <img src={qrShohrabos} alt="QR code for shohrabos.netlify.app" width="104" height="104" className="rounded-xl bg-white p-1 ring-1 ring-black/10" />
              <p className={`text-[12.5px] leading-relaxed ${muted}`}><QrCode size={14} className="mb-1" /><br />Scan to open the full ShohrabOS desktop on your phone.</p>
            </div>
          </div>
        </section>

        <section className="reveal no-print py-8">
          <h2 className="text-[13px] font-bold uppercase tracking-[.18em] text-pink-500">Build in public</h2>
          <p className={`mt-2 max-w-xl text-[14px] ${muted}`}>One honest email when Shohrab ships something new. No spam, unsubscribe anytime.</p>
          <div className="mt-4 max-w-xl"><NewsletterForm dark={dark} /></div>
        </section>
        <footer className={`mt-6 flex flex-wrap items-center gap-3 border-t pt-7 text-[13px] ${dark ? 'border-white/10' : 'border-black/[.07]'} ${muted}`}>
          <span>© {new Date().getFullYear()} Md. Shohrab Hossain · INFINISOFT TECHNOLOGY</span>
          <button onClick={onEnterOS} className="no-print ml-auto flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 font-semibold text-white shadow transition hover:brightness-110">
            <Monitor size={15} /> Enter ShohrabOS
          </button>
        </footer>
      </main>
    </div>
  )
}

// ================= v1.4: Achievements + Guestbook =================
function AchievementsApp({ dark, achievements = {}, openApp }) {
  const unlocked = ACHIEVEMENTS.filter((a) => achievements[a.id]).length
  const pct = Math.round((unlocked / ACHIEVEMENTS.length) * 100)
  const openedCount = readOpenedApps().filter((a) => APPS[a]).length
  const totalApps = Object.keys(APPS).length
  return (
    <div className="p-6 max-[700px]:p-4">
      <div className="flex flex-wrap items-center gap-5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white shadow-md">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/40"><Trophy size={32} /></span>
        <div className="min-w-[220px] flex-1">
          <h2 className="text-[24px] font-bold leading-tight">Trophy cabinet</h2>
          <p className="text-[13.5px] text-white/90">{unlocked} of {ACHIEVEMENTS.length} achievements unlocked · saved on this device</p>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-black/25">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="text-center">
          <div className="text-[40px] font-extrabold leading-none">{pct}%</div>
          <div className="text-[11px] uppercase tracking-wider text-white/85">complete</div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
        {ACHIEVEMENTS.map((a) => {
          const got = !!achievements[a.id]
          const Icon = a.icon
          return (
            <div key={a.id} data-achievement={a.id} className={`flex items-start gap-4 rounded-xl p-4 ring-1 transition ${got
              ? dark ? 'bg-amber-400/10 ring-amber-400/30' : 'bg-amber-50 ring-amber-200 shadow-sm'
              : dark ? 'bg-white/[.04] ring-white/10 opacity-70' : 'bg-white ring-black/[.06] opacity-75'}`}>
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full shadow ${got ? 'bg-gradient-to-br from-amber-400 to-orange-600 text-white' : dark ? 'bg-white/10 text-zinc-400' : 'bg-zinc-200 text-zinc-500'}`}>
                <Icon size={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <b className="text-[15px]">{a.name}</b>
                  {got
                    ? <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-emerald-600">Unlocked</span>
                    : <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide ${dark ? 'bg-white/10' : 'bg-zinc-200'}`}>Locked</span>}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug opacity-70">{a.desc}</span>
                {a.progress && (
                  <span className="mt-2 block">
                    <span className={`block h-2 overflow-hidden rounded-full ${dark ? 'bg-white/12' : 'bg-black/10'}`}>
                      <span className="block h-full rounded-full bg-gradient-to-r from-pink-500 to-purple-600" style={{ width: `${Math.min(100, (openedCount / totalApps) * 100)}%` }} />
                    </span>
                    <span className="mt-1 block text-[11.5px] opacity-65">{openedCount} of {totalApps} apps opened</span>
                  </span>
                )}
                {got && <span className="mt-1 block text-[11px] opacity-55">{new Date(achievements[a.id]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
              </span>
            </div>
          )
        })}
      </div>
      <p className="mt-5 text-[12.5px] opacity-60">
        Tip: the Terminal hides an easter egg, Snap Assist fills the other half, and Mac mode is one switch away in Settings.
        <button onClick={() => openApp('settings', { payload: 'Personalization' })} className="ml-1.5 font-semibold text-[var(--accent)] hover:underline">Open Settings</button>
      </p>
    </div>
  )
}

const GUESTBOOK_SEED = [
  { id: 'seed-1', name: 'Shohrab', message: 'Welcome to my desktop! Every app here works — open Projects, try the Terminal, and leave a note. 🐅', color: 'yellow', seed: true },
  { id: 'seed-2', name: 'INFINISOFT', message: 'Websites & web apps from $499, built to grow revenue. infinisoftech.com', color: 'pink', seed: true },
  { id: 'seed-3', name: 'Copilot', message: 'Ask me anything about Shohrab — I am a real AI now. 🤖', color: 'blue', seed: true },
]
const NOTE_COLORS = {
  yellow: 'bg-[#fef08a] text-zinc-800',
  pink: 'bg-[#fbcfe8] text-zinc-800',
  blue: 'bg-[#bae6fd] text-zinc-800',
  green: 'bg-[#bbf7d0] text-zinc-800',
  purple: 'bg-[#ddd6fe] text-zinc-800',
}
function GuestbookApp({ dark }) {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('shohrabos-guestbook'))
      return Array.isArray(saved) ? saved : []
    } catch { return [] }
  })
  const [shared, setShared] = useState(false)
  const [status, setStatus] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [color, setColor] = useState('yellow')
  const myTokens = () => { try { return JSON.parse(localStorage.getItem('shohrabos-guestbook-tokens')) || {} } catch { return {} } }
  const loadShared = () => api('guestbook').then((out) => {
    const tokens = myTokens()
    setNotes((out.notes || []).map((n) => ({ ...n, mine: !!tokens[n.id] })))
    setShared(true)
  }).catch(() => setShared(false))
  useEffect(() => { loadShared() }, [])
  const persistLocal = (next) => {
    setNotes(next)
    try { localStorage.setItem('shohrabos-guestbook', JSON.stringify(next)) } catch { /* ignore */ }
  }
  const add = async (e) => {
    e.preventDefault()
    const n = name.trim().slice(0, 40)
    const m = message.trim().slice(0, 220)
    if (!n || !m) return
    try {
      const out = await api('guestbook-add', { name: n, message: m, color })
      const tokens = myTokens()
      tokens[out.note.id] = out.deleteToken
      localStorage.setItem('shohrabos-guestbook-tokens', JSON.stringify(tokens))
      setNotes((prev) => [{ ...out.note, mine: true }, ...prev.filter((x) => !x.seed || true)].slice(0, 200))
      setShared(true)
      setStatus('Your note is live on the shared wall!')
    } catch (err) {
      if (shared) { setStatus(err.message); return }
      persistLocal([{ id: `note-${Date.now()}`, name: n, message: m, color, at: Date.now() }, ...notes])
      setStatus('Saved on this device (shared wall unreachable).')
    }
    setMessage('')
    playFx('notify')
    trackEvent('guestbook_note')
  }
  const removeNote = async (note) => {
    if (shared) {
      try {
        await api('guestbook-delete', { id: note.id, deleteToken: myTokens()[note.id] })
        setNotes((prev) => prev.filter((n) => n.id !== note.id))
        setStatus('Note removed.')
      } catch (err) { setStatus(err.message) }
    } else {
      persistLocal(notes.filter((n) => n.id !== note.id))
    }
  }
  const all = shared ? notes : [...notes, ...GUESTBOOK_SEED]
  return (
    <div className="p-6 max-[700px]:p-4">
      <SectionTitle sub="A shared wall — every visitor sees your note.">Guestbook</SectionTitle>
      <div className="mb-4 flex flex-wrap items-center gap-2"><span data-testid="guestbook-mode" className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ring-1 ${shared ? 'bg-emerald-500/15 text-emerald-600 ring-emerald-500/30' : 'bg-amber-500/15 text-amber-700 ring-amber-500/30'}`}>{shared ? '● Live shared wall' : 'Offline — notes saved on this device'}</span>{status && <span className="text-[12.5px] font-medium text-[var(--accent)]">{status}</span>}</div>
      <form onSubmit={add} className={`rounded-2xl p-5 ring-1 ${dark ? 'bg-white/[.05] ring-white/10' : 'bg-white ring-black/[.06] shadow-sm'}`}>
        <div className="flex flex-wrap gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Your name" aria-label="Your name"
            className={`min-w-[160px] flex-1 rounded-lg px-3.5 py-2.5 text-[14px] outline-none ring-1 focus:ring-2 focus:ring-[var(--accent)] ${dark ? 'bg-white/8 ring-white/12' : 'bg-zinc-50 ring-black/10'}`} />
          <div className="flex items-center gap-1.5" role="group" aria-label="Note colour">
            {Object.keys(NOTE_COLORS).map((c) => (
              <button key={c} type="button" aria-label={`Note colour ${c}`} aria-pressed={color === c} onClick={() => setColor(c)}
                className={`h-8 w-8 rounded-lg shadow-sm ring-2 transition ${NOTE_COLORS[c]} ${color === c ? 'scale-110 ring-zinc-500' : 'ring-black/10 hover:scale-105'}`} />
            ))}
          </div>
        </div>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={220} rows={2} placeholder="Write something kind, a project idea, or just say hello…" aria-label="Your message"
          className={`mt-3 w-full resize-none rounded-lg px-3.5 py-2.5 text-[14px] outline-none ring-1 focus:ring-2 focus:ring-[var(--accent)] ${dark ? 'bg-white/8 ring-white/12' : 'bg-zinc-50 ring-black/10'}`} />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={!name.trim() || !message.trim()} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 text-[14px] font-semibold text-white shadow transition hover:brightness-110 disabled:opacity-45">
            <Pin size={15} /> Pin my note
          </button>
          <span className="text-[12px] opacity-60">{message.length}/220 · your note appears for every visitor. Be kind — Shohrab moderates the wall.</span>
        </div>
      </form>
      <div className="mt-6 grid grid-cols-3 gap-4 max-[820px]:grid-cols-2 max-[520px]:grid-cols-1">
        {all.map((note, i) => (
          <article
            key={note.id}
            data-note={note.id}
            className={`relative min-h-[150px] rounded-md p-4 pt-6 shadow-[0_10px_24px_rgba(0,0,0,.18)] transition hover:rotate-0 hover:scale-[1.02] ${NOTE_COLORS[note.color] || NOTE_COLORS.yellow}`}
            style={{ transform: `rotate(${[-2.2, 1.6, -1.2, 2.4, -1.8, 1.2][i % 6]}deg)` }}
          >
            <span className="absolute left-1/2 top-0 h-5 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] rounded-sm bg-white/45 shadow-sm ring-1 ring-black/5" aria-hidden="true" />
            {(note.mine || (!shared && !note.seed)) && (
              <button aria-label={`Delete note by ${note.name}`} title="Delete my note" onClick={() => removeNote(note)}
                className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/10 text-zinc-700 transition hover:bg-[#c42b1c] hover:text-white">
                <Trash2 size={13} />
              </button>
            )}
            <p className="whitespace-pre-wrap break-words text-[14.5px] font-medium leading-relaxed">{note.message}</p>
            <footer className="mt-3 flex items-center gap-1.5 text-[12.5px] font-bold opacity-75">
              <Heart size={12} className="text-pink-600" /> {note.name}
              {note.at && <span className="font-medium opacity-60">· {new Date(note.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>}
            </footer>
          </article>
        ))}
      </div>
    </div>
  )
}


// ================= v1.4: Mac shell =================
function MacMenuBar({ dark, now, windows, openApp, onRecruiter, onTour, onFullscreen, isFullscreen, onLock, onSwitchWindows, onSwitchOS, onSpotlight, onControlCenter, onCalendar, onLaunchpad, onShortcuts, onClipboard, panel }) {
  const [openMenu, setOpenMenu] = useState(null)
  const activeApp = [...windows].filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.app
  const activeTitle = activeApp ? (activeApp === 'explorer' ? 'Finder' : APPS[activeApp].title) : 'ShohrabOS'
  const item = (label, action, icon) => ({ label, action, icon })
  const menus = {
    app: [
      item(`About ${activeTitle}`, () => openApp(activeApp || 'about')),
      item('30-second portfolio', onRecruiter),
      item('Settings…', () => openApp('settings', { payload: 'Personalization' })),
      item('Lock Screen', onLock),
      item('Switch to Windows 11', onSwitchWindows),
    ],
    apple: [
      item('About ShohrabOS', () => openApp('about')),
      item('30-second portfolio', onRecruiter),
      item('Guided tour', onTour),
      item(isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen', onFullscreen),
      item('Lock Screen', onLock),
      item('Switch to Windows 11', onSwitchWindows),
    ],
    File: [
      item('New Finder Window', () => openApp('explorer')),
      item('Open Projects', () => openApp('projects')),
      item('Open Resume.pdf', () => openApp('resume')),
      item('Write a Message', () => openApp('mail')),
    ],
    Edit: [
      item('Clipboard History', onClipboard),
      item('Open Notepad', () => openApp('notepad')),
      item('Open Paint', () => openApp('paint')),
    ],
    View: [
      item('Launchpad', onLaunchpad),
      item('Achievements', () => openApp('achievements')),
      item('Guestbook', () => openApp('guestbook')),
      item('Personalization…', () => openApp('settings', { payload: 'Personalization' })),
    ],
    Window: Object.keys(APPS).sort((a, b) => APPS[a].title.localeCompare(APPS[b].title)).map((app) =>
      item(`${windows.some((w) => w.app === app) ? '● ' : ''}${app === 'explorer' ? 'Finder' : APPS[app].title}`, () => openApp(app))),
    Help: [
      item('Ask Copilot', () => openApp('copilot')),
      item('Keyboard Shortcuts', onShortcuts),
      item('30-second portfolio', onRecruiter),
      item('Contact Shohrab', () => openApp('mail')),
    ],
  }
  const menuBtn = (key, label, bold = false) => (
    <span key={key} className="relative">
      <button
        aria-label={key === 'apple' ? 'Apple menu' : `${label} menu`}
        aria-expanded={openMenu === key}
        onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === key ? null : key); playFx('click') }}
        onMouseEnter={() => { if (openMenu) setOpenMenu(key) }}
        className={`rounded px-2.5 py-[3px] text-[13px] leading-tight transition max-[700px]:px-1.5 max-[700px]:text-[12px] ${bold ? 'font-bold' : 'font-medium'} ${openMenu === key ? (dark ? 'bg-white/20' : 'bg-black/12') : dark ? 'hover:bg-white/12' : 'hover:bg-black/[.07]'}`}
      >
        {key === 'apple' ? <Apple size={16} className="fill-current" /> : label}
      </button>
      {openMenu === key && (
        <span className={`panel-shadow anim-fade absolute left-0 top-[calc(100%+5px)] z-[240] block max-h-[70dvh] w-[248px] overflow-y-auto rounded-lg p-1.5 thin-scroll ${dark ? 'acrylic-dark text-zinc-100' : 'acrylic-light text-zinc-900'}`} onClick={(e) => e.stopPropagation()}>
          {menus[key].map((m) => (
            <button key={m.label} onClick={() => { setOpenMenu(null); m.action && m.action() }}
              className={`block w-full truncate rounded-md px-3 py-[5px] text-left text-[13px] ${dark ? 'hover:bg-[var(--accent)] hover:text-white' : 'hover:bg-[var(--accent)] hover:text-white'}`}>
              {m.label}
            </button>
          ))}
        </span>
      )}
    </span>
  )
  return (
    <div
      data-testid="mac-menu-bar"
      className={`absolute inset-x-0 top-0 z-[220] flex h-7 items-center gap-0.5 px-3 ${dark ? 'bg-zinc-900/55 text-zinc-100' : 'bg-white/45 text-zinc-900'} shadow-[0_1px_12px_rgba(0,0,0,.14)] backdrop-blur-2xl`}
      onClick={(e) => e.stopPropagation()}
    >
      {menuBtn('apple', 'Apple')}
      {menuBtn('app', activeTitle, true)}
      <span className="flex items-center max-[700px]:hidden">
        {['File', 'Edit', 'View', 'Window', 'Help'].map((m) => menuBtn(m, m))}
      </span>
      <span className="ml-auto flex items-center gap-1">
        <PresencePill className="mr-1 max-[900px]:hidden" />
        <button aria-label="Switch operating system" title="Switch operating system" onClick={(e) => { e.stopPropagation(); setOpenMenu(null); onSwitchOS() }}
          className={`flex items-center gap-1.5 rounded px-2 py-[3px] text-[12.5px] font-semibold transition ${dark ? 'hover:bg-white/12' : 'hover:bg-black/[.07]'}`}>
          <WindowsLogo size={14} /> <span className="max-[900px]:hidden">Switch OS</span>
        </button>
        <button aria-label="Spotlight" title="Spotlight search" onClick={(e) => { e.stopPropagation(); setOpenMenu(null); onSpotlight() }}
          className={`rounded px-2 py-[3px] transition ${panel === 'search' ? (dark ? 'bg-white/20' : 'bg-black/12') : dark ? 'hover:bg-white/12' : 'hover:bg-black/[.07]'}`}>
          <Search size={15} />
        </button>
        <button aria-label="Control Center" title="Control Center" onClick={(e) => { e.stopPropagation(); setOpenMenu(null); onControlCenter() }}
          className={`rounded px-2 py-[3px] transition ${panel === 'quick' ? (dark ? 'bg-white/20' : 'bg-black/12') : dark ? 'hover:bg-white/12' : 'hover:bg-black/[.07]'}`}>
          <span className="flex items-center gap-1"><Wifi size={15} /><Volume2 size={15} className="max-[700px]:hidden" /><BatteryMedium size={18} className="max-[700px]:hidden" /></span>
        </button>
        <button aria-label="Date and time" title="Calendar & notifications" onClick={(e) => { e.stopPropagation(); setOpenMenu(null); onCalendar() }}
          className={`rounded px-2 py-[3px] text-[13px] font-medium transition max-[700px]:text-[12px] ${panel === 'calendar' ? (dark ? 'bg-white/20' : 'bg-black/12') : dark ? 'hover:bg-white/12' : 'hover:bg-black/[.07]'}`}>
          {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}&nbsp;&nbsp;{fmtTime(now)}
        </button>
      </span>
      {openMenu === 'app' && (
        <span className="fixed inset-0 z-[-1]" onClick={() => setOpenMenu(null)} />
      )}
    </div>
  )
}

function MacDock({ dark, windows, openApp, onLaunchpad, launchpadActive, onRecruiter, onSwitchWindows }) {
  const dockApps = ['explorer', 'edge', 'projects', 'vscode', 'terminal', 'mail', 'store', 'photos', 'copilot', 'achievements', 'guestbook', 'minesweeper', 'maps', 'settings', 'recycle']
  const label = (app) => (app === 'explorer' ? 'Finder' : APPS[app].title)
  return (
    <div data-testid="mac-dock" className="absolute inset-x-0 bottom-2.5 z-[215] flex justify-center px-2" onClick={(e) => e.stopPropagation()}>
      <div className={`flex max-w-full items-end gap-1 overflow-x-auto rounded-[22px] px-2.5 pb-2 pt-2 shadow-[0_18px_50px_rgba(0,0,0,.35)] ring-1 backdrop-blur-2xl thin-scroll ${dark ? 'bg-zinc-800/45 ring-white/20' : 'bg-white/40 ring-black/10'}`}>
        <span className="group relative flex shrink-0 flex-col items-center">
          <span className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium opacity-0 shadow-lg transition group-hover:opacity-100 ${dark ? 'bg-zinc-800/90 text-zinc-100' : 'bg-white/90 text-zinc-900'}`}>Launchpad</span>
          <button aria-label="Launchpad" title="Launchpad" onClick={onLaunchpad}
            className={`grid h-12 w-12 origin-bottom place-items-center rounded-[13px] shadow-md ring-1 ring-white/25 transition duration-200 hover:scale-[1.28] ${launchpadActive ? 'bg-zinc-500' : 'bg-gradient-to-br from-zinc-500 to-zinc-700'} max-[700px]:h-10 max-[700px]:w-10`}>
            <LayoutGrid size={24} className="text-white" />
          </button>
          <span className={`mt-1 h-1 w-1 rounded-full ${launchpadActive ? (dark ? 'bg-white' : 'bg-zinc-800') : 'bg-transparent'}`} />
        </span>
        <span className={`mx-0.5 mb-1.5 w-px self-stretch ${dark ? 'bg-white/25' : 'bg-black/15'}`} aria-hidden="true" />
        {dockApps.map((app) => {
          const running = windows.some((w) => w.app === app)
          return (
            <span key={app} className="group relative flex shrink-0 flex-col items-center">
              <span className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium opacity-0 shadow-lg transition group-hover:opacity-100 ${dark ? 'bg-zinc-800/90 text-zinc-100' : 'bg-white/90 text-zinc-900'}`}>{label(app)}</span>
              <button aria-label={`Dock ${label(app)}`} title={label(app)} onClick={() => openApp(app)}
                className="origin-bottom transition duration-200 hover:-translate-y-1.5 hover:scale-[1.28]">
                <AppGlyph app={app} size={48} />
              </button>
              <span className={`mt-1 h-1 w-1 rounded-full ${running ? (dark ? 'bg-white' : 'bg-zinc-800') : 'bg-transparent'}`} />
            </span>
          )
        })}
        <span className={`mx-0.5 mb-1.5 w-px self-stretch ${dark ? 'bg-white/25' : 'bg-black/15'}`} aria-hidden="true" />
        <span className="group relative flex shrink-0 flex-col items-center">
          <span className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium opacity-0 shadow-lg transition group-hover:opacity-100 ${dark ? 'bg-zinc-800/90 text-zinc-100' : 'bg-white/90 text-zinc-900'}`}>Switch to Windows</span>
          <button aria-label="Dock Switch operating system" title="Switch operating system" onClick={onSwitchWindows}
            className="grid h-12 w-12 origin-bottom place-items-center rounded-[13px] bg-gradient-to-br from-sky-500 to-blue-700 shadow-md ring-1 ring-white/25 transition duration-200 hover:-translate-y-1.5 hover:scale-[1.28] max-[700px]:h-10 max-[700px]:w-10">
            <WindowsLogo size={24} />
          </button>
          <span className="mt-1 h-1 w-1 rounded-full bg-transparent" />
        </span>
        <span className="group relative flex shrink-0 flex-col items-center">
          <span className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium opacity-0 shadow-lg transition group-hover:opacity-100 ${dark ? 'bg-zinc-800/90 text-zinc-100' : 'bg-white/90 text-zinc-900'}`}>30-second portfolio</span>
          <button aria-label="Dock 30-second portfolio" title="30-second portfolio" onClick={onRecruiter}
            className="grid h-12 w-12 origin-bottom place-items-center rounded-[13px] bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-md ring-1 ring-white/25 transition duration-200 hover:-translate-y-1.5 hover:scale-[1.28] max-[700px]:h-10 max-[700px]:w-10">
            <BadgeCheck size={24} />
          </button>
          <span className="mt-1 h-1 w-1 rounded-full bg-transparent" />
        </span>
      </div>
    </div>
  )
}


// ================= v1.5: Linux (Ubuntu/GNOME) shell =================
function LinuxTopBar({ dark, now, windows, openApp, onActivities, onCalendar, onSystem, onSwitchOS, panel }) {
  const active = [...windows].filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]
  return (
    <div data-testid="linux-top-bar" className="absolute inset-x-0 top-0 z-[220] flex h-8 items-center bg-[#1d1d1d]/92 px-2 text-white shadow-[0_1px_10px_rgba(0,0,0,.35)] backdrop-blur-xl" onClick={(e) => e.stopPropagation()}>
      <button aria-label="Activities" aria-pressed={panel === 'start'} onClick={onActivities}
        className={`rounded-full px-3.5 py-1 text-[13px] font-semibold transition ${panel === 'start' ? 'bg-[#e95420]' : 'hover:bg-white/12'}`}>Activities</button>
      {active && (
        <button onClick={() => openApp(active.app)} className="ml-1 hidden items-center gap-2 rounded-full px-3 py-1 text-[13px] font-medium hover:bg-white/12 sm:flex">
          <AppGlyph app={active.app} size={16} /> {APPS[active.app].title}
        </button>
      )}
      <button aria-label="Date and time" onClick={onCalendar} className="absolute left-1/2 -translate-x-1/2 rounded-full px-3.5 py-1 text-[13px] font-semibold hover:bg-white/12">
        {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}&nbsp;&nbsp;{fmtTime(now)}
      </button>
      <span className="ml-auto flex items-center gap-1">
        <PresencePill className="mr-1 max-[900px]:hidden" />
        <button aria-label="Switch operating system" title="Switch operating system" onClick={onSwitchOS} className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-semibold hover:bg-white/12">
          <Layers size={14} /> <span className="max-[900px]:hidden">Switch OS</span>
        </button>
        <button aria-label="System menu" title="System menu" onClick={onSystem} className="flex items-center gap-2 rounded-full px-3 py-1 hover:bg-white/12">
          <Wifi size={15} /><Volume2 size={15} className="max-[700px]:hidden" /><BatteryMedium size={18} /><Power size={14} />
        </button>
      </span>
    </div>
  )
}

function LinuxDock({ dark, windows, openApp, onShowApps, showAppsActive, onSwitchOS }) {
  const dockApps = ['explorer', 'edge', 'projects', 'vscode', 'terminal', 'mail', 'store', 'photos', 'copilot', 'guestbook', 'minesweeper', 'settings']
  const label = (app) => (app === 'explorer' ? 'Files' : APPS[app].title)
  return (
    <div data-testid="linux-dock" onClick={(e) => e.stopPropagation()}
      className="absolute z-[215] flex bg-[#2c001e]/72 shadow-[0_14px_44px_rgba(0,0,0,.45)] ring-1 ring-white/12 backdrop-blur-2xl max-[700px]:inset-x-2 max-[700px]:bottom-2 max-[700px]:flex-row max-[700px]:items-center max-[700px]:gap-1 max-[700px]:overflow-x-auto max-[700px]:rounded-2xl max-[700px]:px-2 max-[700px]:py-1.5 min-[701px]:bottom-0 min-[701px]:left-0 min-[701px]:top-8 min-[701px]:w-[64px] min-[701px]:flex-col min-[701px]:items-center min-[701px]:gap-1 min-[701px]:overflow-y-auto min-[701px]:px-1.5 min-[701px]:py-2 thin-scroll">
      {dockApps.map((app) => {
        const running = windows.some((w) => w.app === app)
        return (
          <span key={app} className="group relative flex shrink-0 items-center">
            {running && <span className="absolute -left-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#e95420] max-[700px]:-bottom-0.5 max-[700px]:left-1/2 max-[700px]:top-auto max-[700px]:-translate-x-1/2" />}
            <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-md bg-zinc-900/95 px-2.5 py-1 text-[12px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 max-[700px]:hidden">{label(app)}</span>
            <button aria-label={`Dock ${label(app)}`} title={label(app)} onClick={() => openApp(app)}
              className={`grid h-12 w-12 place-items-center rounded-xl transition hover:bg-white/14 max-[700px]:h-11 max-[700px]:w-11 ${running ? 'bg-white/10 ring-1 ring-white/15' : ''}`}>
              <AppGlyph app={app} size={36} />
            </button>
          </span>
        )
      })}
      <span className="min-[701px]:mt-auto" />
      <span className="group relative flex shrink-0 items-center">
        <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-md bg-zinc-900/95 px-2.5 py-1 text-[12px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 max-[700px]:hidden">Switch OS</span>
        <button aria-label="Dock Switch operating system" title="Switch operating system" onClick={onSwitchOS}
          className="grid h-12 w-12 place-items-center rounded-xl text-white transition hover:bg-white/14 max-[700px]:h-11 max-[700px]:w-11">
          <Layers size={24} />
        </button>
      </span>
      <span className="group relative flex shrink-0 items-center">
        <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-md bg-zinc-900/95 px-2.5 py-1 text-[12px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 max-[700px]:hidden">Show Applications</span>
        <button aria-label="Show Applications" title="Show Applications" aria-pressed={showAppsActive} onClick={onShowApps}
          className={`grid h-12 w-12 place-items-center rounded-xl text-white transition max-[700px]:h-11 max-[700px]:w-11 ${showAppsActive ? 'bg-[#e95420]' : 'hover:bg-white/14'}`}>
          <LayoutGrid size={25} />
        </button>
      </span>
    </div>
  )
}

function Launchpad({ dark, openApp, onClose, linux = false, windows = [] }) {
  const [q, setQ] = useState('')
  const apps = Object.keys(APPS)
    .filter((app) => APPS[app].title.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => APPS[a].title.localeCompare(APPS[b].title))
  return (
    <div data-testid={linux ? "activities-overview" : "launchpad"} className={`anim-fade absolute inset-0 z-[218] overflow-y-auto backdrop-blur-2xl thin-scroll ${linux ? "bg-[#2c001e]/70" : "bg-black/35"}`} onClick={onClose}>
      <div className="mx-auto max-w-4xl px-6 pb-32 pt-16" onClick={(e) => e.stopPropagation()}>
        <div className={`mx-auto flex w-[min(320px,90vw)] items-center gap-2.5 rounded-full px-4 py-2 ring-1 ${dark ? 'bg-white/15 text-white ring-white/20' : 'bg-white/70 text-zinc-800 ring-black/10'}`}>
          <Search size={15} className="shrink-0 opacity-70" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={linux ? "Type to search" : "Search"} aria-label={linux ? "Activities search" : "Launchpad search"}
            className="w-full bg-transparent text-center text-[14px] outline-none placeholder:opacity-70" />
        </div>
        <div className="mt-10 grid grid-cols-7 gap-x-4 gap-y-8 max-[820px]:grid-cols-5 max-[560px]:grid-cols-4">
          {apps.map((app) => (
            <button key={app} aria-label={`Launchpad ${app === 'explorer' ? 'Finder' : APPS[app].title}`} onClick={() => openApp(app)}
              className="group flex flex-col items-center gap-2.5 text-center">
              <span className="transition duration-200 group-hover:scale-110"><AppGlyph app={app} size={64} /></span>
              <span className="w-full truncate text-[12.5px] font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,.6)]">
                {app === 'explorer' ? 'Finder' : APPS[app].title.replace('Microsoft ', '').replace('Visual Studio ', '')}
              </span>
            </button>
          ))}
          {apps.length === 0 && <p className="col-span-full py-10 text-center text-white/85">No apps match “{q}”</p>}
        </div>
        <p className="mt-12 text-center text-[12px] text-white/70">Click anywhere outside to close · {apps.length} apps</p>
      </div>
    </div>
  )
}
