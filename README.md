# Queueify — recovered source checkpoint

This branch preserves the recovered Queueify Spotify genre and artist discovery app before the Modern Minimal redesign.

## Recovered files

- `src/index.html` — original frontend source supplied from the user's existing app.
- `src/api/config.js` — Spotify client configuration endpoint.
- `src/api/musicbrainz.js` — artist genre metadata endpoint (currently backed by Deezer).

The deployment-specific Vercel feedback overlay was omitted from the recovered frontend. The application's Spotify login, matching, playlist selection, device handling, and saved-queue behaviour have otherwise been retained as the recovery baseline.

## Safety

- This is the recovery branch: `recovery/queueify-original-source`.
- The production deployment has not been replaced or modified.
- Build and test redesign work on `feature/modern-minimal-preview`.
- Do not merge or promote to production without testing and explicit approval.

Production URL: https://spotify-genre-queue.vercel.app/
