# Queueify — Modern Minimal redesign

Status: Approved visual direction
Branch: design/modern-minimal
Scope: Design specification only. Do not replace production code until the complete application source has been recovered, reviewed, and tested in a preview deployment.

## Design decision

Use **Modern Minimal** with the existing Spotify-inspired dark and green palette. The interface should feel like a polished music-discovery product: clean, confident, fast to understand, and focused on the music.

## Visual foundations

| Token | Value | Use |
|---|---|---|
| Background | #090D0B | App canvas |
| Surface | #151E18 | Main cards and panels |
| Surface raised | #202B23 | Inputs, playlist rows, secondary panels |
| Border | #29372E | Subtle separators and card edges |
| Spotify green | #1ED760 | Primary actions, active states, success |
| Text | #FFFFFF | Main text |
| Muted text | #A8B5AC | Supporting text and metadata |
| Danger | #F15B5B | Errors only |

Use restrained shadows, subtle borders, consistent 12–18px corner radii, and clear spacing. Avoid excessive gradients, glass effects, neon glows, or decorative animation.

## App structure

### Header
- Queueify mark and wordmark on the left.
- Spotify connection state on the right.
- Account/profile control where already supported.
- Keep the header compact and consistent across screens.

### Home / Discover
- Main headline: “Find your next sound.”
- Short supporting line explaining discovery.
- Clear discovery mode switch: Genre / Artist.
- Playlist selector with artwork, name, and track count.
- Genre chips with unmistakable selected/unselected states.
- One prominent green “Find matching songs” action.
- Scanning progress and status displayed in context, not as blocking popups.

### Match results / Queue preview
- Show match count and scan status.
- Each track row includes artwork, title, artist, and a clear add/queued state.
- Provide a review step before queueing where possible.
- Keep the queue action prominent and prevent accidental duplicate additions.
- Empty, loading, partial-result, rate-limit, and error states must all be designed.

### Navigation
Use four clear destinations:
- Home
- Discover
- Queue
- Saved

On narrow screens, use a compact bottom navigation. On desktop, use a compact top or side navigation depending on the recovered app structure. Do not remove existing functionality to fit the new navigation.

## Interaction and feedback

- Selected genre chips use Spotify green with dark text; unselected chips use raised dark surfaces.
- Buttons have clear hover, focus, pressed, disabled, and loading states.
- Playlist and track rows have visible hover/focus affordances.
- Show progress for long playlist scans.
- Explain Spotify 429/quota cooldowns clearly and preserve locally held songs.
- Never claim that a track was queued until Spotify confirms success.
- Keep connection and playback-device status distinct.

## Responsive behaviour

- Desktop: balanced two-column layout where it improves scanability; avoid stretching track rows excessively.
- Tablet: collapse secondary panels before reducing text sizes.
- Mobile: single-column flow, large tap targets, genre chips that wrap, and bottom navigation.
- Keep primary actions visible without requiring excessive scrolling.

## Accessibility

- Maintain strong text contrast.
- Do not communicate selected, queued, or error states by colour alone.
- Use visible keyboard focus.
- Use descriptive labels for icon-only controls.
- Respect reduced-motion preferences.

## Implementation guardrails

1. Recover and back up the complete original source before editing application code.
2. Preserve Spotify OAuth/PKCE, redirect URI, scopes, token refresh, playlist pagination, matching, device handling, held queue, and cooldown logic unless a separately tested bug fix is approved.
3. Keep credentials and secrets out of client-side code and Git.
4. Implement on a feature branch and deploy a Vercel preview first.
5. Test desktop and mobile layouts plus Spotify connect, playlist loading, genre/artist discovery, queueing, inactive-device handling, and 429 cooldown behaviour.
6. Do not promote to production until the user approves the preview.

## Acceptance checklist

- [ ] Visual direction matches Modern Minimal and Spotify-inspired colours.
- [ ] Existing Spotify login still works.
- [ ] Playlists load and can be selected.
- [ ] Genre and artist discovery both work.
- [ ] Results show artwork and useful track metadata.
- [ ] Queue success/failure states are accurate.
- [ ] Rate-limit cooldown messaging is clear and safe.
- [ ] Mobile and desktop layouts are usable.
- [ ] No secrets are committed.
- [ ] Preview deployment is approved before production changes.
