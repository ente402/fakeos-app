# Changelog

All notable changes to this project are documented here.

## v1.4.0 - 2026-12-31
- On-device AI assistant: llama.cpp compiled for Android arm64 with a native JNI
  bridge; model Qwen2.5-3B-Instruct GGUF (Q4_K_M, about 2 GB) is downloaded once
  on first use and then runs fully offline on the device
- Removed cloud provider and API key settings; the assistant runs locally only
- The web version shows a preview card explaining that the assistant is app-only
- Assistant can still operate the app (add, complete, delete entries)

## v1.3.0 - 2026-12-31
- KI provider selection in settings: Auto (free keyless service), Groq, Gemini
- API key field (stored locally on the device only)
- The KI assistant can now operate the app: it receives the open entries as
  context and may add, complete or delete entries via an `AKTIONEN` protocol;
  the raw protocol line is hidden from the displayed chat message

## v1.2.0 - 2026-12-31
- Premium visual redesign: aurora background, glass panels, gradient accents,
  stat cards (Today / Open / Done), meta pills, staggered list animations
- Added INTERNET permission so the built-in AI assistant can reach the network
- AI chat retries once after rate-limit errors
- Fixed an orphan `.finally` block that broke all app JavaScript
- Stat cards stay hidden while the list is empty

## v1.1.0 - 2026-12-31
- Boot screen with animated logo and loading bar
- Bundled Inter font (open source) instead of system fonts
- Native Android notifications via Java bridge (channel, vibration, permission request)

## v1.0.0 - 2026-12-30
- Initial release: natural-language capture, combined task and appointment list,
  sections, filters, notification banners, settings with JSON export/import