# FakeOS

A self-contained personal organizer app: tasks, appointments and an AI assistant in one dark, premium-looking interface.

## Features
- Natural-language capture: type e.g. "friday 10 am dentist" and FakeOS creates a dated appointment
- Combined list of tasks and appointments with sections (Overdue, Today, Tomorrow, This week, Later)
- Filters: All / Today / Done
- Built-in AI assistant (free, keyless service) for questions
- Native Android notifications with vibration (in-app banners as fallback on the web)
- Boot screen, bundled Inter font, aurora/glass visual design
- Local-first: all data stays on the device; export/import as JSON in settings

## Repository layout
- `index.html` - the whole app (UI, logic, styles) in one file
- `sw.js`, `manifest.webmanifest` - web app manifest and service worker
- `icon-*.png` - app icons (generated)

## Build the Android APK
The APK is built on the development machine with a small PowerShell script
(`build-apk.ps1`) that compiles the WebView shell in `apk-src/` against the
Android SDK and bundles the web files of this project as assets.

## Notes
- The Inter font (`inter.ttf`) is bundled inside the Android build but not stored in
  this repository (GitHub contents API size limit); the web version falls back to
  system fonts when the font file is absent.
- The app UI language is German (user preference); all project artifacts
  (code comments, commit messages, changelog, README) are in English.