# Queueify — Modern Minimal preview

This branch contains the recovered Queueify app with the approved Modern Minimal interface and preview-only reliability fixes.

## Application files

- `index.html` and `api/` — Vercel project-root entry point and API routes used by the preview deployment.
- `src/index.html` and `src/api/` — recovered source layout retained as a reference copy.
- `design/modern-minimal-redesign.md` — approved design direction and acceptance checklist.

## Preview

Branch: `feature/modern-minimal-preview`

Preview deployment: https://spotify-genre-queue-8y97egjb7-kizzle1.vercel.app/

The preview uses Vercel's time-limited share link when one is issued. The Spotify OAuth redirect URI remains set to the production callback until the preview callback URI is registered in the Spotify developer dashboard.

## Changes in this branch

- Modern Minimal dark/green dashboard, responsive mobile navigation, clearer playlist selection and discovery flow.
- Saved-queue and device-transfer requests now use the shared Spotify cooldown-aware API helper.
- Removed the unused background auto-sync function and corrected the saved-queue instructions.
- Artist genre cache entries are parsed defensively and expire after 14 days.

## Safety

- This branch does not replace the production branch.
- The live production deployment remains untouched.
- Do not merge or promote this branch until preview testing is complete and the user explicitly approves.
