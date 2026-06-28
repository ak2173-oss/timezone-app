# Running Timezone Clock on a real iPhone (with real haptics)

The web app is the source of truth (`index.html`). Capacitor wraps that same file in a
native iOS shell so it can use the **real Taptic Engine** via `@capacitor/haptics`.
This is required on **iOS 26.5+**, where the pure-web `<input switch>` haptic hack no
longer fires programmatically.

Everything below works **from Windows — no Mac needed.**

## How haptics are wired
`index.html`'s `haptic()` helper auto-detects the environment:
- **Inside the Capacitor app** → `Capacitor.Plugins.Haptics.selectionChanged()` (real
  Taptic ratchet on each ruler snap). `haptic.impact('LIGHT'|'MEDIUM'|'HEAVY')` is also
  available for stronger detents.
- **In Safari / QR preview** → falls back to `navigator.vibrate` + the hidden switch
  hack, or silently no-ops. So the same file still works everywhere.

## Local dev loop (unchanged)
Keep iterating in the browser / on the phone via live-server + QR exactly as before.
Capacitor only matters when you want to feel real haptics on the device.

## Build → install (one-time setup, then repeatable)

### Stage 2 — Build the `.ipa` (Codemagic, free tier)
1. Push this repo to GitHub.
2. Sign up at codemagic.io (free: 500 mac-minutes/month) and connect the repo.
3. Run the **`ios-unsigned`** workflow (defined in `codemagic.yaml`). It produces an
   **unsigned** `TimezoneClock-unsigned.ipa` as a build artifact.
4. Download the `.ipa` to your Windows PC.

### Stage 3 — Install on the iPhone (SideStore, free Apple ID)
1. One-time: install **SideStore** on the iPhone from Windows (via Sideloadly —
   https://docs.sidestore.io). Uses a free Apple ID; auto-re-signs over Wi-Fi so the
   7-day expiry stays invisible.
2. Open the `.ipa` in SideStore → install. SideStore signs it with your Apple ID.
3. Launch the app — the ruler scrub now drives the real Taptic Engine.

> Free-account limits: 3 sideloaded apps at once, weekly re-sign (SideStore automates it).

## Upgrading to TestFlight later ($99/yr, smoothest)
Pay the Apple Developer membership, switch `codemagic.yaml` to Codemagic's managed
code-signing + `app_store_connect` publishing. Then installs are a one-tap link in
TestFlight, builds last 90 days, no sideloading. Same scaffold — just the CI signing
+ publish blocks change.

## Local commands
```
npm run sync:web   # mirror index.html into www/ (staging, not a build)
npm run cap:sync   # sync:web + cap sync (refresh native project after web changes)
npm run cap:ios    # sync + open Xcode (Mac only)
```
