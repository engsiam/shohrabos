# ShohrabOS — Windows 11 Portfolio

A portfolio that feels like running Windows 11. Lock screen, desktop, Start menu,
taskbar, draggable/snap windows and **23 fully working apps** — built with
React + Tailwind CSS by **Md. Shohrab Hossain** (INFINISOFT TECHNOLOGY).

**Live:** https://shohrabos.netlify.app

![Desktop](docs/desktop.png)

## Highlights

- **Pure Windows 11 clone feel** — Fluent acrylic taskbar/panels, Bloom-style
  wallpaper, Windows 11 colours and icons (recreated, no Microsoft assets).
- **Theme follows your PC** — opens in Dark or Light to match your system
  (`prefers-color-scheme`), live-switches with it, and can be overridden in
  Settings (System / Light / Dark, saved).
- **Everything is functional** — no dead clicks:
  - Edge loads the real [infinisoftech.com](https://www.infinisoftech.com)
    and [homam.shop](https://homam.shop) inside the window, with tabs,
    address bar, bookmarks, favorites bar and history.
  - Terminal with branded commands: `neofetch`, `open projects`,
    `theme dark`, `wallpaper pink`, `help`, history + Tab completion.
  - File Explorer command bar (New/Copy/Paste/Rename/Delete/Sort/View/
    Details/Search), Settings with every page working — desktop **and**
    lock-screen wallpaper, accent colour that applies across the UI.
  - Authentic 6-layout **Snap Layouts** flyout, Win+Arrow and drag-to-edge
    snapping, Task Manager with End task, Power menu
    (Lock/Sleep/Restart/Shut down with boot screen).
  - Copilot (answers questions about Shohrab), Calculator, Notepad
    (autosave), Paint (pen/eraser/shapes/fill), Photos (zoom, next/prev),
    Clock (world clock, stopwatch, timer), Mail, Resume, Services Store,
    VS Code with search/source-control/extensions.
- **Keyboard** — Alt+Tab, Win+E, Win+I, Win+D, Win+L, Win+Arrow snap,
  Ctrl+Shift+Esc Task Manager.
- **v1.3 WOW update** — synthesized sound FX, night light, Snap Assist,
  taskbar hover previews with close, clipboard history (Win+V), emoji panel
  (Win+.), shortcuts overlay (Win+/), a guided tour, Minesweeper, Maps
  (OpenStreetMap), Windows Update page, one-click theme packs, live GitHub
  stats + QR share, Aero shake, corner snapping, a Terminal `bsod` easter
  egg, and PWA install with offline shell.
- **v1.4 — two operating systems, one portfolio**
  - **30-second recruiter portfolio** (`?mode=recruiter`, lock-screen /
    Start / welcome-card buttons): premium one-page portfolio with hero,
    proof points, skills, 8 projects, services + prices, experience,
    contact CTAs, QR and print-friendly résumé; dark/light follows your PC.
  - **Mac mode** (`?mode=mac`, Settings → Personalization, Start footer):
    menu bar with working Apple/File/Edit/View/Window/Help menus,
    Spotlight, Control Center, magnifying Dock with running dots,
    Launchpad, traffic-light windows, Finder — every app still works.
  - **Deep links**: `?app=projects` (combine with `&mode=mac`) opens that
    app after sign-in; every window titlebar has a share icon copying its
    deep link.
  - **Achievements** (15 trophies, toast on unlock, progress cabinet) and
    a **Guestbook** sticky-note wall (notes persist on the visitor's
    device — honestly labelled, no fake shared data).
  - **Real AI Copilot**: answers portfolio questions via the free
    Pollinations text API with Shohrab's facts as context, typing
    indicator, action buttons, and seamless rule-based fallback offline.
  - **Privacy-friendly analytics**: app opens / feature use counted only
    in the visitor's localStorage (Settings → Privacy & analytics chart,
    clear button); events also go to `window.dataLayer` /
    `window.shohrabTrack` (gtag-ready) — no external tracker is loaded.
- **v1.5 — fully dynamic + three operating systems**
  - **Real email**: Mail, recruiter contact, booking and quote forms send
    through Netlify Forms (hidden detection forms in `index.html`) *and*
    store a copy in the admin inbox. Configure the notification email in
    Netlify → Forms → Form notifications after deploy.
  - **Book a call** (next 7 days, Dhaka-time slots, honest "request"
    wording) and an **instant quote estimator** in the Services Store and
    recruiter page — both land as leads.
  - **Shared guestbook wall**, **live presence** ("N exploring now"),
    **live chat with Shohrab** (Copilot → Chat tab), **newsletter**
    subscribe + CSV export, and **real analytics** (app opens per day,
    modes, countries — no PII, IPs hashed for rate limiting only).
  - **Admin panel** (Settings → Admin, or `?admin`): first visit creates
    a PIN (salted hash in Blobs, HMAC session token). Inbox, chat
    replies + online toggle, analytics charts, guestbook moderation,
    newsletter export, and live content — availability, announcement
    banner, prices, featured project. Set the PIN immediately after
    deploying, before sharing the link.
  - **Linux mode** (`?mode=linux`, Terminal `linux`): Ubuntu/GNOME shell
    — top bar with Activities + centred clock, left Dock (bottom on
    mobile), Activities overview, GNOME window buttons, Aubergine
    wallpaper and Yaru orange accent by default (your manual wallpaper
    choice is never overridden).
  - **Obvious OS switching**: lock-screen 3-way toggle
    (Windows 11 / macOS / Linux), welcome-card + taskbar/Dock/menu-bar
    "Switch OS" picker, first-sign-in tip toast, Settings, Terminal.
  - Architecture: one Netlify Function (`netlify/functions/api.mjs`) +
    Netlify Blobs + Netlify Forms — no new accounts, zero cost. Every
    read has a static fallback; if Blobs is unavailable the function
    falls back to in-memory storage and the site keeps working.
    **Deploy zip must include** `dist/` contents at root **plus**
    `netlify.toml` and `netlify/functions/` (and `package.json` so
    `@netlify/blobs` bundles).
- Verified with **Playwright functional tests (test.mjs–test9.mjs) +
  API unit tests**, zero console errors.

![Snap Layouts](docs/snap-layouts.png)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5177
npm run build    # production build in dist/
```

## Deploy

Netlify site — `netlify.toml` is included (build `npm run build`, publish
`dist`, functions `netlify/functions`, SPA redirect). Manual zip deploys
must include the `dist/` contents at the zip root plus `netlify.toml`,
`netlify/functions/` and `package.json`.

## Author

**Md. Shohrab Hossain** — Full-Stack Engineer, INFINISOFT TECHNOLOGY
- Website: https://infinisoftech.com
- LinkedIn: https://www.linkedin.com/in/md-shohrab-hossain-dev
- GitHub: https://github.com/engsiam

© 2026 Md. Shohrab Hossain · INFINISOFT TECHNOLOGY. Portfolio Edition v1.5.
Windows is a trademark of Microsoft; this is an original recreation for
portfolio purposes and is not affiliated with Microsoft.

## Deploy note (manual zip)
Bundle the function first (`npm run bundle:function`), then zip `dist/` contents at root plus `netlify.toml`, `package.json`, and `netlify/functions/api.bundled.mjs` renamed to `api.mjs`. Unbundled `@netlify/blobs` does not persist on zip deploys (verified 27 Dec 2026).
