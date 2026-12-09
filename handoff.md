# Handoff — portfolio site session (2026-12-06)

Plain React + Vite portfolio, no backend, dev server on port 5174. This note covers the Work-grid
patent/project cards and the `FlowArrows` connector feature built/iterated this session.

## What's in place

- **Work grid** (`src/App.jsx`): `projects` (4 real projects) and `patents` (`src/patents-data.js`,
  2 patents) render through one shared `ProjectCard`/`ProjectVisual` component — patents are shaped
  like project entries (`tone/cover/tags/metric`) so they're visually identical, no separate patent
  card style.
- **Side nav**: horizontal header nav fades out past `scrollY > 500`, replaced by a fixed left-side
  vertical pill nav (`.side-nav`), both driven by one `scrolled` state + native scroll listener.
- **`mark.hl`**: real yellow background highlight (`box-decoration-break:clone`), not just colored text.
- **`FlowArrows`** (`src/App.jsx`, function `FlowArrows`): SVG overlay connecting the project/patent
  cards in narrative order (retail → agripulse-patent → steering → agripulse-patent → neuroamicus →
  chalowalkpar → gardaai). Rebuilt from scratch several times this session — current behavior:
  - **Anchors**: picks facing edges based on relative card position — left/right at mid-height when
    cards share a row, top/bottom when they share a column, and source's facing side → target's
    bottom edge when neither (a genuine diagonal). This was iterated a lot; the goal each time was
    "never cut across a card's text," confirmed against live screenshots.
  - **Curve**: single quadratic Bézier, control point biased 70% toward the end point (J-hook shape,
    not a symmetric bow), same hook direction every time (no alternating sign).
  - **Draw-on-scroll**: each path's `getTotalLength()` drives `stroke-dasharray`/`dashoffset`; one
    `IntersectionObserver` per redraw triggers the reveal. `rootMargin: '0px 0px -50% 0px'` (fires once
    an arrow reaches the top half of the viewport) — **do not shrink this back to a thin middle band**;
    a `-45%/-45%` band was tried and arrows could get scrolled past in a single frame without ever
    firing (confirmed bug, fixed by widening the band).
  - **Arrowhead**: each arrow has its own `<marker>` (not shared) so its arrowhead can fade in
    independently, `opacity:0 → 1` with `transition-delay` matching the tail's draw duration (currently
    0.55s both places — if you change one, change the other).
- **About section**: recognition card swapped from hackathon stat to "₹10L seed funding raised for GardaAI" (`TrendingUp` icon).

## Key decisions / constraints to respect

- Never fabricate facts, patent numbers, dates, or technical claims — only what the user explicitly
  confirmed. `patents-data.js` has a comment at the top reiterating this.
- Every visual change this session was verified live via Chrome (console check + screenshot) before
  being reported done — keep doing that for any further FlowArrows tuning, since anchor geometry is
  easy to get subtly wrong (several past iterations looked right in theory but crossed text in practice).
- Ponytail mode (full) active for the whole session — smallest diff, no unrequested abstraction. The
  FlowArrows anchor logic is intentionally one function with a few branches, not a configurable system.

## Open / not done

- No outstanding user request as of this note — last task (speed up the draw-in animation) was
  completed and verified.
- Not tracked as a todo, just an old open offer never followed up on: whether more phrases should get
  the `mark.hl` yellow-highlight treatment (offered once, user never answered).
- If FlowArrows ever needs touching again: re-read the anchor logic in `FlowArrows` (`src/App.jsx`)
  fully before changing it — it has three branches (same-row / same-column / diagonal) that took
  several rounds of visual feedback to land on.

---

# Handoff — dec2026resume branch session (2026-12-09)

Everything below is pushed. Verified clean working tree, local `HEAD` == `origin/dec2026resume`.

**Latest commit: `fce2bbb`** — `git clone https://github.com/Prabuddha747/prabuddhaportfolio.git && git checkout dec2026resume` (or `git checkout <commit>` for an exact snapshot).

After cloning: `npm install` (regenerates `node_modules`), `npm run build` (regenerates `dist`).

## Session log (commits, newest first)

- `fce2bbb` Update session handoff ledger (this file)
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
- Filesystem is case-insensitive on this Mac but git is case-sensitive: this very file is tracked as `handoff.md` (lowercase) — writing `HANDOFF.md` silently edits the same tracked file instead of creating a new one. Worth remembering before creating any new file here with a name close to an existing one.
