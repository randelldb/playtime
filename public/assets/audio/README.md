# Audio Assets

Place compressed short audio files here for production.

Expected starter filenames used by `src/lib/audio/sound-library.ts`:
- `ui/tap-soft.mp3`
- `success/chime-short.mp3`
- `retry/try-again-soft.mp3`
- `celebration/confetti-pop.mp3`
- `voice/en/welcome.mp3`
- `voice/en/tap-red-balloon.mp3`
- `voice/en/tap-blue-balloon.mp3`
- `voice/en/tap-green-balloon.mp3`
- `voice/en/tap-yellow-balloon.mp3`

Notes:
- Keep files short for low-latency playback.
- Prefer mono/low bitrate where quality remains acceptable for toddlers.
- Add localized voice prompts under `voice/<locale>/...`.
