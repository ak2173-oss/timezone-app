# Timezone Clock

A visual, drag-based timezone comparison tool. Set two cities, drag the clock hands, and instantly see what time it is somewhere else in the world.

![Timezone Clock preview](https://github.com/ak2173-oss/timezone-app/raw/main/.github/preview.png)

**[Live Demo →](https://ak2173-oss.github.io/timezone-app)**

---

## Features

- **Drag clock hands** to scrub through time — both hands move together, locked to the real offset between the two cities
- **DST-aware** — uses IANA timezone names and `Intl.DateTimeFormat`, so daylight saving time is always correct
- **Now button** — snaps both clocks to the current real time in each city
- **35 cities** across every major region and UTC offset, including half-hour zones (Mumbai UTC+5:30, Tehran UTC+3:30)
- **12h / 24h toggle**
- **Drag slider** at the bottom to nudge time forward or backward in 30-minute or 1-hour increments
- **Animated arc** between the two hands shows the time gap with a flowing wave effect
- **Keyboard accessible** — full control without a mouse (see [Keyboard Shortcuts](#keyboard-shortcuts))
- **Zero dependencies** — single HTML file, no install, no build step

---

## Usage

### Option 1 — Open directly
Download or clone the repo, then open `index.html` in any modern browser.

### Option 2 — Serve locally
```bash
git clone https://github.com/ak2173-oss/timezone-app.git
cd timezone-app
python3 -m http.server 8080
# then open http://localhost:8080
```

That's it. No `npm install`, no build step.

---

## How it works

1. Pick two cities from the dropdowns
2. Drag either clock hand — the other hand moves automatically to stay at the correct offset
3. Read the time difference in the banner below ("New York is 5 hours behind London")
4. Click **Now** at any time to jump back to current real time

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Focus the clock |
| `←` `→` | Move yellow hand ±30 min |
| `↑` `↓` | Move yellow hand ±30 min |
| `Shift` + arrow | Move yellow hand ±1 hour |
| `Alt` + arrow | Move white hand ±30 min |
| `Alt` + `Shift` + arrow | Move white hand ±1 hour |

---

## Cities included

North America, South America, Europe, Africa, Middle East, South Asia, Southeast Asia, East Asia, Oceania — 35 cities total including all major UTC half-hour and quarter-hour offsets.

---

## Tech stack

| Technology | Purpose |
|---|---|
| React 18 (CDN) | UI rendering and state |
| Babel Standalone | In-browser JSX compilation |
| `Intl.DateTimeFormat` | DST-aware timezone offset calculation |
| SVG | Clock face, hands, and wave animation |

No bundler, no framework CLI, no node_modules. Everything runs in a single HTML file.

---

## Browser support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires `Intl.DateTimeFormat` with `timeZone` support — available in every browser since 2017.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

---

## License

[MIT](LICENSE) © Agneya — Zaffre Studios
