# Junaira Bakes — Design System

**Register:** brand. The interface is the shop's voice: warm paper, rose ink, cocoa structure, photographs treated as the proof of craft.

**Source of truth:** `app/globals.css` (`:root`). Every token below is declared there and consumed by `app/**` or `components/**`. Anything the interface still carries as a raw literal is listed under **Not yet tokenized**, not presented as a system value.

---

## Color system

Warm paper-and-rose. Neutrals carry a whisper of the brand hue (OKLCH hue 38–75), never neutral gray. No gradients. No dark mode: depth comes from solid `--cocoa` blocks, not from a dark theme.

| Token | Hex | OKLCH | Role |
|---|---|---|---|
| `--paper` | `#fffaf5` | `oklch(98.8% 0.0085 67.7)` | Page background, light surface |
| `--paper-deep` | `#f6eee6` | `oklch(95.3% 0.0137 67.7)` | Photo wells, matte behind lightbox images |
| `--ink` | `#38251f` | `oklch(28.6% 0.0311 38.3)` | Primary text |
| `--muted` | `#806b62` | `oklch(54.5% 0.0302 44.5)` | Secondary text, counters (4.82:1 on `--paper`) |
| `--rose` | `#df7486` | `oklch(68.6% 0.1338 10.6)` | Display italics, accents, icons. Decorative only: 2.90:1 on `--paper` |
| `--rose-strong` | `#b94c63` | `oklch(56.5% 0.1419 9.8)` | Eyebrow labels, item numbers, focus ring, rose CTA |
| `--rose-light` | `#efd0d1` | `oklch(88.4% 0.0348 15.6)` | Text selection |
| `--cocoa` | `#553225` | `oklch(35.7% 0.0556 41.1)` | Dark sections, primary CTA fill, outlined controls |
| `--line` | `#e8dbd1` | `oklch(89.9% 0.0197 60.1)` | Hairline borders, dividers |
| `--on-dark` | `#fff9f1` | `oklch(98.5% 0.0124 75.4)` | Text and icons on `--cocoa` surfaces |
| `--scrim` | `#2f1d16d9` | — | Modal backdrop |

**Rules**

- `--rose` never carries body copy. It is display type, icons, and 2px focus rings.
- Text on `--cocoa` uses `--on-dark`, never white.
- 60/30/10: paper and cocoa are the narrators, rose is the protagonist and stays under 10% of any view.
- Color is never the only carrier of state: focus also draws a 2px outline, the active tile also moves.

---

## Typography

| Token | Value | Role |
|---|---|---|
| `--serif` | `Georgia, "Times New Roman", serif` | Display voice: headings, photo captions, order-step titles, lightbox title |
| `--sans` | `Arial, Helvetica, sans-serif` | Body, navigation, controls, uppercase eyebrows |

Two families only. The serif is the personality, the sans is the instrument. Uppercase eyebrows are sans at 10px with `.16em` tracking.

**Hierarchy is contrast, not size alone:** a serif display line, a small tracked uppercase label, and a muted sans paragraph are the three levels used throughout.

**Measure:** hero description 390px, section intro 250px, order copy 340px.

Sizes are raw clamps in component rules today; see **Not yet tokenized**.

---

## Spacing

No spacing tokens exist. The interface follows a 4px rhythm (18px gutters, 34px, 44px, 104px section padding) with `clamp()` for page-level padding: `clamp(22px, 8vw, 116px)`.

---

## Component tokens

**Edges.** Photographs are square (0 radius) because they are the artifact. The lightbox panel is a 2px-radius paper card with a 1px warm border. Circular controls (44px) exist only in the lightbox. `999px` pills are reserved for actions, never for surfaces.

**Depth.** Two levels: a raised paper note (`0 10px 35px`) and CTA hover (`0 9px 24px`). The lightbox uses `0 14px 34px color-mix(in srgb, var(--cocoa) 13%, transparent)` so its shadow is derived from the palette rather than a black shadow.

**Borders.** 1px `--line` hairlines for structure; 1px `--cocoa` for outlined controls (`.gallery-more`); 1px `color-mix(in srgb, var(--cocoa) 25%, var(--paper))` for the modal frame.

**Focus.** `:focus-visible` only: 2px solid `--rose-strong` with 2–3px offset. No `outline: none` anywhere.

**Touch targets.** Minimum 44px for every new control (lightbox close, prev, next, show-more).

---

## Button system

| Class | Form | Use |
|---|---|---|
| `.button` | pill, min-height 52px, 11–12px bold sans | Base for all actions |
| `.button--dark` | `--cocoa` fill, `--on-dark` text | Primary action: order on WhatsApp |
| `.button--rose` | `--rose-strong` fill, white text | Secondary in-page action |
| `.button--cream` | `#fff5ea` fill, `--cocoa` text | Action inside a cocoa section |
| `.button--small` | 42px pill | Header CTA |
| `.gallery-more` | 44px outlined pill, transparent fill, fills with `--cocoa` on hover | Progressive disclosure |

Hover lifts 2px. Press state is the default transform reset. Labels name the action ("Show 3 more cakes"), never "OK".

---

## Motion

- **State changes:** `.2s ease` (color, background, border).
- **Entrances:** `240–280ms cubic-bezier(.22, .61, .36, 1)`; gallery tiles use 28ms stagger on newly revealed items only.
- **Image zoom:** `.5s ease` on hover over a photo button.
- Exits are never slower than entrances.
- `prefers-reduced-motion: reduce` collapses every transition and animation; the global rule at the end of `globals.css` already enforces it.

Motion is feedback for an action (a tile arriving after "Show more", the lightbox settling), never a blanket page fade-in.

---

## Gallery pattern

Five cakes on first paint, three more per activation, then the control disappears once the set is exhausted. Numbers are stable and zero-padded (`01`–`15`). Each photo is a `<button>` that opens a native `<dialog>`: focus moves to the close control, `Escape` and backdrop clicks close, `←`/`→` move between cakes, focus returns to the originating tile. The modal shows the whole cake with `object-fit: contain` and sizes itself to the photo's intrinsic ratio, so portrait and landscape cakes both read properly.

---

## Anti-references

- Not a generic e-commerce store: no cart, checkout, price tags, or "add to basket".
- No purple/blue gradients, no glassmorphism, no backdrop blur.
- No card-ification: photos are unframed, no rounded image cards, no shadowed tiles.
- No emoji in interface copy, no exclamation points, no marketing preamble.
- No floating stat cards, no centered SaaS hero, no feature-tile grid.
- No stock photography. Real delivered cakes only.

---

## Not yet tokenized

These are real, deliberate values in `globals.css` without a custom property. They are recorded here for the next pass; they are **not** system tokens yet.

- **Type scale:** `h1 clamp(54px, 6.4vw, 88px)/.98`, `h2 clamp(38px, 4.2vw, 58px)/1.03`, body `13–15px/1.8`, eyebrow `10px/.16em`, figure caption `14px`, control labels `11–12px`.
- **Spacing:** `104px` gallery section padding, `88px` order section, `34px` control rows, `18px` grid gutters, `clamp(22px, 8vw, 116px)` page padding.
- **Shadow literals:** `0 10px 35px #4e342113` (hero note), `0 9px 24px #4a281a24` (button hover).
- **One-off colors:** `#745e55` (nav and text links), `#765e53` (eyebrow), `#8b766e` (small metadata), `#fff5ea` (cream button), `#70422f` / `#a9465d` (button hover fills), `#e9b7b5` / `#633c30` (hero sticker), `#f5e9e2` (offer section ground).
