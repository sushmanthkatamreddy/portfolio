# Sushmanth Katamreddy — Portfolio (v8)

Hand-coded portfolio for senior brand & motion designer positioning. No frameworks, no build step. ~70KB total.

## What's in here

**Homepage (`index.html`)** — 14 sections:
1. Floating pill nav with backdrop blur
2. Hero with massive SUSHMANTH background wordmark + parallax depth layers
3. Scrolling marquee strip (pauses on hover)
4. Stats — "Why work with me" (4 cards with subtle 3D float)
5. **Projects** — featured Quadrant card + 5 case study cards
6. Full-bleed quote band
7. **What I Make** — Riwa-style pill-row expandable list (8 rows)
8. **UX/UI Work** — 4 cards
9. How I Work (4-step process)
10. **Clients wall** — all 6 entries link to `clients.html`
11. About preview
12. Orange CTA banner (with floating ambient glow)
13. Contact section
14. Bottom footer with massive SUSHMANTH wordmark

**Case study pages (6)** in `case-studies/`:
- Riwa project detail layout: category pill, /PROJECTNAME slash, VIEW PROJECT CTA, date, full meta table (Client / Industry / Timeline / **Tech Stack**), full-bleed hero with cropped corners, 3 numbered content blocks

**Capability pages (7)** in `capabilities/`:
- Hero, gallery (7 items), Deliverables & Scope (8 numbered items), Approach quote on dark band, Used in Projects (linked case studies), prev/next nav

**Other pages:**
- `about.html`, `clients.html`

## v8: 3D + Motion (what's new)

### 3D effects (CSS-only, no libraries)
- **Mouse-tracking 3D tilt** on stat cards, work cards, UX cards, and capability cards — cards rotate up to ~3.5° toward the cursor position. Subtle, not gimmicky.
- **Stat cards float subtly** when idle — staggered 6-second cycle gives the cards life without being distracting. Pauses on hover.
- **Featured project card** lifts forward (translateZ) on hover with slight Y-axis rotation.
- **Parallax depth layers in hero** — 4 SVG layers (circles, dashed orbits, geometric shapes) move at different scroll speeds, creating real depth without 3D libraries. One layer slowly rotates.

### Motion (micro-interactions)
- **Pulsing dot indicators** — the "available for senior roles" red dot and cyan dots on labels pulse with expanding shadow rings
- **Cursor follower** — soft cyan glow follows the cursor on dark sections only. Lerps smoothly. Enlarges over links. Hidden on touch devices.
- **Scroll-triggered reveals** — content fades up with stagger (0.08s delay between siblings)
- **CTA banner ambient glow** — soft drifting radial gradient
- **Marquee** — scrolls infinitely, pauses on hover for readability
- **Capability icon micro-rotation** — red glyph icons scale up and tilt slightly on row hover

### Accessibility
- All motion respects `prefers-reduced-motion: reduce` — when the user has that set, animations stop, transitions become instant, cursor follower hides
- All 3D effects only fire on devices with hover capability (skipped on touch)
- Touch devices get the static version of every effect

## Deploy in 5 minutes (free)

1. Unzip
2. Go to **app.netlify.com/drop**
3. Drag the `sushmanth-portfolio` folder
4. Free URL instantly. Rename to `sushmanth.netlify.app` in site settings.

## Customizing

**Accent colors** — top of `styles.css`:
- `--accent: #d63614;` (vermilion)
- `--accent-2: #76e4fc;` (cyan)
- `--ink: #0b0d14;` (dark)
- `--paper: #f0f0f0;` (light)

**Fonts** — Sora (display), Inter (body), IBM Plex Mono (labels)

**Disable any 3D/motion effect** — find the relevant rule in `styles.css` under the "3D + MOTION EFFECTS" comment block at the bottom of the file.

**Image specs:**

| Where | Aspect | Size |
|-------|--------|------|
| Work cards | 4:3 | 1600×1200 |
| Wide freelance card | 21:9 | 2400×1029 |
| Case study hero | 16:9 | 2400×1350 |
| Capability gallery | 1:1 | 1200×1200 |
| About portrait | 3:4 | 1200×1600 |
| UX cards | 4:3 | 1600×1200 |

Compress at **tinypng.com** before uploading.

## Honest notes for shipping

1. **Replace SVG placeholders with real work.** The geometric SVGs in `images/` are placeholders. Your real Quadrant motion stills, Yellowbites packaging, Gate reports, GRK hoardings need to go here before you ship.

2. **UX/UI section** — 4 SVG placeholders. Swap with real UX work OR delete the section if you don't have 4 defensible projects.

3. **Tech Stack rows** on case studies are pre-filled. Verify each matches what you actually used.

4. **Stats numbers** (100%, 7+, 50+, +40%) — verify accurate before shipping. Recruiters ask.

5. **AI Workflows** is positioned as workflow integration, not service. Keep it that way unless you ship AI-led projects.

Built in Hyderabad, IN.
