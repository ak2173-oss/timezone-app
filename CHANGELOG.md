# Changelog

All notable changes to this project are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions follow [Semantic Versioning](https://semver.org/).

---

## [2.0.0] — 2026-05-02

Complete overhaul. New timezone engine, responsive layout, keyboard support, and accessibility pass.

### Added
- **Now button** — sets both clocks to the real current time in each selected city
- **12h / 24h toggle** — switch display format at any time
- **Keyboard control** — arrow keys move yellow hand; `Alt`+arrow for white hand; `Shift` for hour steps
- **UTC offset label** — shown beneath each city card (e.g. `UTC-4`, `UTC+5:30`)
- **Half-hour tick marks** — always-visible dots between each hour position on the clock face
- **35 cities** across all major regions and UTC offsets (was 10)
- **Inline SVG favicon** — eliminates 404 error on page load
- **`aria-live` region** — time changes announced to screen readers
- **`role="application"`** and descriptive `aria-label` on the clock SVG
- **`:focus-visible` rings** on all interactive elements for keyboard navigation
- **`sr-only` utility class** for screen-reader-only content
- `theme-color` and `description` meta tags
- `viewport-fit=cover` for modern mobile safe areas

### Changed
- Timezone offsets replaced with **IANA timezone names** (`America/New_York` etc.) — DST is now computed automatically via `Intl.DateTimeFormat`
- Clock capped at **460px max-width** inside a centered 540px shell — fixes the broken desktop layout where the clock previously filled 95vw
- All inline styles converted to CSS classes with proper media queries
- Hour number color improved (`#9a9a9a` vs old `#888`) for better contrast
- City list expanded from 10 to 35 entries

### Fixed
- **Desktop layout broken** — clock was 1368px wide on a 1440px screen, requiring scroll to see anything
- **`<svg height="auto">` console error** — invalid SVG attribute; sizing moved to CSS
- **`4h 60m` display bug** — floating-point rounding now correctly rounds up to `5 hours`
- **`UTC-4.0001277...` display bug** — offset now rounded to nearest quarter-hour
- **City names truncated** in dropdowns at mobile widths (`New York` → `New`)
- **Fixed UTC offsets** — old version hardcoded offsets (e.g. London always `0`) ignoring DST

---

## [1.2.0] — 2026-03-17

### Added
- Touch drag support for mobile
- Haptic feedback on slider steps (mobile)
- Half-hour snapping on drag

### Changed
- SVG viewBox expanded to accommodate diff text label outside clock face

---

## [1.1.0] — 2026-03-10

### Added
- Time difference text label positioned outside clock arc
- AM/PM badge on each clock hand

### Changed
- Wave animation smoothed to 3-second cycle

### Fixed
- Drag detection logic — click now selects nearest hand rather than always picking zone 1

---

## [1.0.0] — 2026-03-01

Initial release.

### Added
- Two-timezone draggable analog clock
- Animated arc between hands with flowing wave effect
- 10-city dropdown selector
- Time difference banner ("X is N hours ahead/behind Y")
- Horizontal drag slider for rotating both hands
