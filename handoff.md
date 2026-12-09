# Handoff — dec2026resume

Everything below is pushed. Verified clean working tree, local `HEAD` == `origin/dec2026resume`.

**Latest commit: `7765765`** — `git clone https://github.com/Prabuddha747/prabuddhaportfolio.git && git checkout dec2026resume` (or `git checkout 7765765` for this exact snapshot).

After cloning: `npm install` (regenerates `node_modules`), `npm run build` (regenerates `dist`).

## Session log (commits, newest first)

- `7765765` Hide/reveal mobile header on scroll, add resume link to burger menu
- `1643dc6` Stop page sliding horizontally on mobile (`html,body{overflow-x:hidden}` + grid `minmax(0,1fr)` hardening)
- `608c7b1` Shorten B.Tech entry label to drop major name
- `7dfd840` Fix mobile experience timeline: horizontal scroll + image sync
- `33c53b0` Fix cog decoration being oversized/hidden on mobile
- `0560bb9` Add F1-style cog loading animation and background cog decoration
- `17d8b88` Compress images to WebP, torn-edge hero squiggle, Gmail compose links
- `e9b1e38` Add resume preview, curtain/torn-edge polish, and hero/patent content fixes

## Known/flagged items

- `origin/main` is a **different, divergent site version** (no `Experience.jsx`, different commit history). If a deployed URL looks stale, check it's building from `dec2026resume`, not `main`.
- Mobile horizontal-overflow fix is verified in Chrome's layout engine at 280–760px; not verified on a real iOS Safari device (elastic overscroll behaves differently from any emulator).
