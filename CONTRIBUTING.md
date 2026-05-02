# Contributing

Thanks for your interest in contributing to Timezone Clock.

## Getting started

No build tools required. Clone the repo and open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8080
```

The entire app lives in `index.html`. React and Babel load from CDN, so there's nothing to install.

## How to contribute

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature-name`
3. Make your changes in `index.html`
4. Test in Chrome and Firefox at both mobile (375px) and desktop (1280px+) widths
5. Open a pull request with a clear description of what you changed and why

## What's welcome

- New cities / timezones
- Bug fixes
- Accessibility improvements
- UI polish
- Performance improvements

## Code style

- Keep it a single file — the zero-dependency, no-build-step nature is intentional
- No external libraries beyond React and Babel (already loaded via CDN)
- CSS classes preferred over inline styles
- Descriptive variable names; avoid abbreviations

## Reporting bugs

Open an issue with:
- What you expected to happen
- What actually happened
- Browser and OS
- Steps to reproduce
