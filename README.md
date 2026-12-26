# ShohrabOS — Windows 11 Portfolio

A portfolio that feels like running Windows 11. Lock screen, desktop, Start menu,
taskbar, draggable/snap windows and **21 fully working apps** — built with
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
- Verified with **72 Playwright functional tests**, zero console errors.

![Snap Layouts](docs/snap-layouts.png)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5177
npm run build    # production build in dist/
```

## Deploy

Static site — `netlify.toml` is included (build `npm run build`, publish
`dist`, SPA redirect). Any static host works.

## Author

**Md. Shohrab Hossain** — Full-Stack Engineer, INFINISOFT TECHNOLOGY
- Website: https://infinisoftech.com
- LinkedIn: https://www.linkedin.com/in/md-shohrab-hossain-dev
- GitHub: https://github.com/engsiam

© 2026 Md. Shohrab Hossain · INFINISOFT TECHNOLOGY. Portfolio Edition v1.3.
Windows is a trademark of Microsoft; this is an original recreation for
portfolio purposes and is not affiliated with Microsoft.
