# Running Timezone Clock on Android (and publishing to Google Play)

Android is the easy platform: builds on **Windows directly** (no Mac), installing a
test APK takes one tap (no sideloading dance, no 7-day expiry), and Google Play is a
**$25 one-time** developer fee (not a subscription). Your `navigator.vibrate` haptics
also already work in the native Android shell.

The web app (`index.html`) stays the source of truth — Capacitor wraps that same file.

## Two ways to build

### Option 1 — Cloud build (Codemagic, no tools to install)
Run the **`android-debug`** workflow in `codemagic.yaml`. It builds a **debug APK** on a
free Linux runner (Android builds don't need a Mac, so they're faster/cheaper than iOS).
Download `app-debug.apk` from the build artifacts.

### Option 2 — Local build on this Windows PC (needs Android Studio)
1. Install **Android Studio** (bundles the Android SDK + JDK).
2. From the project: `npm run cap:android` — stages the web app, syncs, and opens the
   project in Android Studio.
3. Press **Run ▶** with a USB-connected phone (enable Developer Options + USB debugging)
   or an emulator. The app installs and launches directly.

## Installing the test APK on your phone (dead simple vs iOS)
1. Transfer `app-debug.apk` to the phone (USB, email it to yourself, or a cloud drive).
2. Tap it → Android asks to **allow installing from this source** → allow → Install.
3. Open it. No account, no expiry, no re-signing. Done.

## Publishing to Google Play (when ready)
1. Pay the **$25 one-time** Google Play Developer fee → play.google.com/console.
2. Play requires a **signed release `.aab`** (Android App Bundle), not the debug APK:
   - Generate an upload keystore (Android Studio: Build → Generate Signed Bundle/APK,
     or `keytool`), keep it safe — you need the same key for every future update.
   - Build the release bundle (`./gradlew bundleRelease`) — or have Codemagic do it with
     its managed Android code-signing.
3. Create the app listing in Play Console, upload the `.aab`, fill store details, submit.
   Review is usually quick (hours–days) and far lighter than Apple's.

## Local commands
```
npm run sync:web      # mirror index.html into www/ (staging, not a build)
npm run cap:sync      # sync web into both native projects
npm run cap:android   # sync + open Android Studio
```
