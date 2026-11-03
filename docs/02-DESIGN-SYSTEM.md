# 02 — Design System: Dax Soni Portfolio

**Status:** v2. **Approved by Dax.** Fonts: option A (Bodoni Moda + Newsreader).
**Depends on:** `00-BRIEF.md` v2, `01-REQUIREMENTS.md` v2.
**Rule for every step:** change only what is asked.

---

## 1. The design idea

**Four color worlds, one system.** Your work has four sides (AI ads, web, digital cards, finance and trading). Each side gets its own color family. As the visitor scrolls, the whole page slowly changes color from one world to the next. The same hues exist in dark and light themes; only lightness changes.

You said: "green in dark mode is dark green and black-green, in light mode it's light green, like a color wheel with different categories." This is that, applied to all four categories.

**Where the boldness goes (and nowhere else):**
1. **The type.** A razor-sharp, high-contrast serif (Bodoni Moda) at huge sizes. The giant DAX SONI wordmark goes from sturdy to razor-sharp as you scroll.
2. **The color worlds** shifting between chapters.
3. **The 3D business card** in the hero (the one thing visitors can touch).

Everything else stays quiet: left-aligned text, plenty of space, thin lines.

**Defaults I rejected (so it doesn't look like every other AI-made site):**
- Near-black with one acid-green accent → replaced with four hue worlds, each tuned from a tinted dark.
- Fade-and-slide-up on every section and hover effects on every card → replaced with 3 planned motion moments (section 5).
- Grid of identical rounded cards → work is a numbered list with a cursor-following preview.
- All-caps eyebrow labels, monospace data labels, arrows added to every link, "A · B · C" meta strings → none of these.

**Numbers are used in only 4 places:** the nav index, the 3 chapter markers, the Selected Work list, and the Process steps. These are real sequences or lists, and numbering them is the laures.design style you approved.

---

## 2. Color

### 2.1 Method
Colors are defined in **OKLCH**. The hue (`--h`) belongs to the *world*. Lightness and chroma belong to the *theme*. Change the world and the whole page recolors; change the theme and the same hue goes light or dark.

### 2.2 The color wheel

| World | Used for | Hue (OKLCH °) | Feel |
|---|---|---|---|
| **Emerald** | Site base: hero, Chapter 02 (Web), Process, About, Contact | 158 | Your green: black-green in dark, pale green in light |
| **Indigo** | Chapter 01 (AI Ads & Content) | 272 | The electric blue-violet of the Vertex360 LinkedIn banner |
| **Saffron** | Chapter 03 (Digital Business Cards) | 78 | Gold/metal, like a premium card |
| **Cyan** | Finance & Trading Lab | 215 | Charts and screens |

Scroll order and hue path: Emerald 158 → Indigo 272 → Emerald 158 → Saffron 78 → Cyan 215 → Emerald 158 (always the short way round the wheel).

### 2.3 Token recipe (same for every world)

| Token | Dark (L / C) | Light (L / C) | Use |
|---|---|---|---|
| `--bg` | 0.15 / 0.030 | 0.975 / 0.016 | Page background |
| `--surface` | 0.21 / 0.050 | 0.935 / 0.032 | Panels, form fields, frames |
| `--line` | 0.32 / 0.055 | 0.83 / 0.050 | Dividers (decorative) |
| `--line-strong` | 0.55 / 0.060 | 0.58 / 0.060 | Input borders, focus-adjacent edges |
| `--text` | 0.96 / 0.012 | 0.20 / 0.035 | Main text |
| `--muted` | 0.76 / 0.030 | 0.45 / 0.040 | Secondary text |
| `--accent` | 0.80 / 0.170 | 0.46 / 0.150 | Buttons, links, highlights |
| `--accent-ink` | 0.18 / 0.045 | 0.985 / 0.010 | Text on an accent button |

No pure black or pure white anywhere. No decorative gradients.

### 2.4 Resolved hex values (for Figma and quick checks)

Values clipped to the sRGB range. The code uses the OKLCH recipe above.

**Emerald (158)**

| Token | Dark | Light |
|---|---|---|
| bg | `#020F07` | `#EEFAF3` |
| surface | `#011F0F` | `#D9F0E1` |
| line | `#173B28` | `#ADD2BB` |
| line-strong | `#537C64` | `#5C856D` |
| text | `#ECF4EF` | `#061B10` |
| muted | `#A2B7AA` | `#425C4D` |
| accent | `#3CDE93` | `#056940` |
| accent-ink | `#00170A` | `#F5FCF7` |

**Indigo (272)**

| Token | Dark | Light |
|---|---|---|
| bg | `#070A18` | `#F4F7FE` |
| surface | `#10162F` | `#E2E9FE` |
| line | `#29314F` | `#BCC6E9` |
| line-strong | `#657095` | `#6E799E` |
| text | `#EFF1FA` | `#101526` |
| muted | `#AAB0C5` | `#4D546C` |
| accent | `#A7BAFF` | `#3D4DAA` |
| accent-ink | `#0B1025` | `#F9FAFE` |

**Saffron (78)**

| Token | Dark | Light |
|---|---|---|
| bg | `#120900` | `#FDF6EB` |
| surface | `#231500` | `#F6E7D2` |
| line | `#422F0E` | `#DAC4A3` |
| line-strong | `#856D49` | `#8E7651` |
| text | `#F6F1E9` | `#1F1403` |
| muted | `#BCAF9C` | `#62533C` |
| accent | `#F7AE05` | `#755000` |
| accent-ink | `#1A0F00` | `#FEF9F3` |

**Cyan (215)**

| Token | Dark | Light |
|---|---|---|
| bg | `#000E12` | `#EBFAFE` |
| surface | `#011C23` | `#D3F0F7` |
| line | `#033A44` | `#A3D0DC` |
| line-strong | `#457B88` | `#4E8491` |
| text | `#E9F4F7` | `#001A20` |
| muted | `#9CB6BD` | `#3B5B63` |
| accent | `#0ED4F6` | `#056374` |
| accent-ink | `#00151A` | `#F3FCFE` |

### 2.5 Contrast (calculated, re-check in QA with a tool)

- `text` on `bg`: at least 16.7:1 in all worlds and both themes
- `muted` on `bg` / `surface`: at least 6.8:1 / 6.1:1
- `accent` on `bg`: at least 6.3:1; `accent-ink` on `accent`: at least 6.5:1
- `line-strong` vs `bg` / `surface`: at least 3.9:1 / 3.4:1 (inputs meet the 3:1 non-text rule)

### 2.6 CSS (shape of the tokens)

```css
@property --h { syntax: "<number>"; inherits: true; initial-value: 158; }

:root { --h: 158; }                       /* Emerald, site base */
[data-world="ads"]   { --h: 272; }        /* Indigo  */
[data-world="web"]   { --h: 158; }        /* Emerald */
[data-world="cards"] { --h: 78;  }        /* Saffron */
[data-world="lab"]   { --h: 215; }        /* Cyan    */

[data-theme="dark"] {
  --bg:          oklch(0.15  0.030 var(--h));
  --surface:     oklch(0.21  0.050 var(--h));
  --line:        oklch(0.32  0.055 var(--h));
  --line-strong: oklch(0.55  0.060 var(--h));
  --text:        oklch(0.96  0.012 var(--h));
  --muted:       oklch(0.76  0.030 var(--h));
  --accent:      oklch(0.80  0.170 var(--h));
  --accent-ink:  oklch(0.18  0.045 var(--h));
}
[data-theme="light"] {
  --bg:          oklch(0.975 0.016 var(--h));
  --surface:     oklch(0.935 0.032 var(--h));
  --line:        oklch(0.83  0.050 var(--h));
  --line-strong: oklch(0.58  0.060 var(--h));
  --text:        oklch(0.20  0.035 var(--h));
  --muted:       oklch(0.45  0.040 var(--h));
  --accent:      oklch(0.46  0.150 var(--h));
  --accent-ink:  oklch(0.985 0.010 var(--h));
}
```

**Theme switching:** `data-theme` is set on `<html>` by a tiny inline script before first paint (reads localStorage, falls back to dark), so there is no flash of the wrong theme.

**Known risk:** a hue tween can look muddy halfway between two worlds. If it does in review, crossfade two background layers instead of tweening `--h`. Same tokens, same result at rest.

---

## 3. Typography

| Role | Family | Why |
|---|---|---|
| Display: wordmark, chapter titles, headings | **Bodoni Moda** (variable, roman + italic; weight and optical-size axes) | A modern Didone: thick stems, razor-thin hairlines, the look of luxury fashion and jewellery print. At giant sizes it is dramatic. Most developer portfolios use plain sans-serif, so this makes yours look different at first glance. Optical size controls how sharp the hairlines are, so the wordmark can sharpen as you scroll |
| Text + UI: statements, paragraphs, nav, buttons, forms | **Newsreader** (variable serif, roman + italic) | Made for reading on screens. Calm and refined next to the drama of the display. The whole site stays serif, with no plain sans-serif anywhere |

Both load through `next/font/google` (variable files, latin subset, `display: swap`). Fallbacks: Bodoni Moda → `Didot, "Bodoni 72", Georgia, serif`; Newsreader → `Georgia, serif`. Only the display font is preloaded. Exact axis ranges are confirmed when the fonts are installed in step 04.

### Scale (fluid)

| Style | Font | Size | Style / weight | Line height |
|---|---|---|---|---|
| Wordmark | Bodoni Moda | `clamp(4.5rem, 21vw, 22rem)` | roman, weight 500→900 and optical size low→high on scroll | 0.85 |
| Chapter title | Bodoni Moda | `clamp(3rem, 9vw, 9rem)` | italic, 600, highest optical size | 0.95 |
| H2 | Bodoni Moda | `clamp(2rem, 4.5vw, 4rem)` | roman, 700 | 1.05 |
| H3 | Newsreader | `clamp(1.375rem, 2.2vw, 2rem)` | 500 | 1.2 |
| Statement | Newsreader | `clamp(1.375rem, 2.4vw, 2.25rem)` | 400 | 1.4 |
| Body | Newsreader | `1.125rem` | 400 | 1.6 |
| UI / labels | Newsreader | `0.9375rem` | 500 | 1.3 |
| Small | Newsreader | `0.8125rem` | 500 | 1.4 |

**Rules**
- Bodoni Moda is used only at 28 px and above. Below that its hairlines get too thin, so Newsreader takes over.
- Body line length: max 66 characters (`max-width: 66ch`).
- Labels and buttons are **sentence case**, never all caps. The wordmark is the only caps text.
- Clock and counters use tabular numbers where the font supports them (checked at build).
- Never accent one word of a headline with a different color or italic. A chapter title is italic as a whole.

---

## 4. Layout and space

- **Grid:** 12 columns desktop (≥ 1024 px), 8 tablet, 4 mobile. Gutter 24 px desktop, 16 px mobile. Container max 1440 px; side margin `clamp(16px, 4vw, 64px)`.
- **Breakpoints:** 360, 768, 1024, 1440.
- **Spacing scale (4 px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192. Section padding: 96 mobile, 192 desktop.
- **Alignment:** text is left-aligned. Only the 3D card stage and the footer call to action are centered.
- **Radii (different on purpose):** buttons pill; inputs 10 px; media frames 16 px; full-bleed chapter media 0; the 3D card uses the real card ratio (85.6 × 54 mm, corners about 3.7% of width).
- **Depth:** lines and surface tint, no box shadows. The only shadow is the soft contact shadow under the 3D card, drawn inside the 3D scene.

### Wireframes

**Hero, desktop**
```
┌──────────────────────────────────────────────────────────────────┐
│ Dax Soni            Work  About  Contact        Theme   Motion   │ nav, fixed
│                                                                  │
│  [hero line, written in 03]                ┌────────────────┐    │
│  Founder of Vertex360                      │                │    │
│  Ahmedabad  14:32                          │  3D CARD       │    │
│                                            │  drag / tilt   │    │
│  Start a project                           └────────────────┘    │
│                                              Card A  B  C  D     │ switcher
│                                                                  │
│ DAX SONI   (full-bleed wordmark, sharpens as you scroll)         │
└──────────────────────────────────────────────────────────────────┘
```

**Chapter (example: 01 AI ads and content)**
```
┌──────────────────────────────────────────────────────────────────┐
│ 01                                  (page color drifts to Indigo)│
│ AI ads and                                                       │
│ content            ┌─────────────────────────────────────┐       │
│                    │  full-bleed video reel              │       │
│ One sentence,      │  cursor label: Play                 │       │
│ 20 words max,      └─────────────────────────────────────┘       │
│ serif.                                                           │
│ Tools used: …                              See the work          │
└──────────────────────────────────────────────────────────────────┘
```

**Selected Work list**
```
Selected work
────────────────────────────────────────────────────────────────
01   Project name            Website               2026
────────────────────────────────────────────────────────────────
02   Project name            AI ads                2026   ┌────────┐
────────────────────────────────────────────────────────  │ preview│ follows cursor
03   Project name            Digital card          2025   └────────┘
```

**Hero, mobile (360 px)**
```
┌───────────────────┐
│ Dax Soni     Menu │
│ DAX               │
│ SONI              │
│ ┌───────────────┐ │
│ │  3D CARD      │ │
│ └───────────────┘ │
│ [hero line]       │
│ Founder, Vertex360│
│ Ahmedabad  14:32  │
│ [Start a project] │ sticky bottom
└───────────────────┘
```

---

## 5. Motion

**Principle:** motion either answers something the visitor did, or happens in one of three planned moments. Everything else is still.

**The three planned moments**
1. **Preloader to hero (once per session, 1.8 s max).** DAX SONI appears in Bodoni Moda, sharpening from sturdy (medium weight, low optical size) to razor-sharp (black weight, high optical size) while a counter runs 0 to 100. The panel slides up and the hero is already in place. No other element on the page auto-animates on load.
2. **Color-world drift.** Scrubbed by scroll, tweening `--h` (or crossfading backgrounds, see 2.6) across about 30% of the viewport at each chapter boundary.
3. **Wordmark sharpening.** In the first screen of scroll, the hero wordmark goes from weight 500 to 900 while its optical size goes from lowest to highest, so the hairlines sharpen as the thick strokes grow.

**Visitor-triggered motion (allowed)**
- 3D card: tilt on pointer move (±12°), drag to rotate with inertia, soft spring back.
- Work list: hover shows a cover preview that follows the cursor; row title shifts 8 px.
- Menu: full-screen overlay opens with a clip reveal.
- Chapter links: the chapter's color fills the screen, then the chapter page opens already in that color (instant with reduced motion).
- Theme toggle: 400 ms color transition on `background-color` and `color`.
- Buttons: 150 ms color change.
- Copy email: confirmation toast.

**Tokens**
```css
--ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
--ease-inout:  cubic-bezier(0.65, 0, 0.35, 1);
--t-fast: 150ms;  --t-base: 300ms;  --t-slow: 600ms;  --t-reveal: 900ms;
```
Lenis: `lerp 0.1`, smooth wheel on, native touch scrolling on mobile. Lenis and GSAP share one ticker. Lenis stops while the menu is open.

**Pinning** only on desktop (≥ 1024 px) and only for chapter media. Mobile uses normal flow.

**Do not add:** fade-up on every section, hover effects on every card, parallax on everything, scroll-jacking, auto-playing sound.

**Reduced motion** (system setting or the footer toggle): no Lenis, no pinning, no weight, optical-size, or hue tweening (hue switches at the chapter boundary), no preloader, no marquee movement, custom cursor off, videos show a poster with a Play button. Drag on the 3D card still works because the visitor triggers it.

---

## 6. Components

| Component | Spec |
|---|---|
| **Nav** | Fixed top. Left: "Dax Soni". Center/right: Work, About, Contact (numbered 01–03 in the menu overlay only). Right: theme toggle, motion toggle, menu button on mobile. Hides on scroll down, returns on scroll up |
| **Theme toggle** | Two-state switch, label "Dark" / "Light", 44 px target |
| **Motion toggle** | Label "Full motion" / "Reduced motion" |
| **Menu overlay** | Full screen, big Bodoni Moda links, email and socials at the bottom |
| **Button, primary** | Pill, `--accent` fill, `--accent-ink` text, 48 px tall |
| **Button, secondary** | Pill, 1 px `--line-strong` outline, `--text` |
| **Text link** | Underline offset 4 px, thickens on hover. No arrows added |
| **Work row** | Number, title, type, year in separate columns. 1 px `--line` divider. Cover preview follows cursor on desktop; on touch the row opens the case study |
| **Case study hero** | Title, role, tags, year, then full-bleed cover |
| **Media frames** | Websites in a browser frame, digital cards in a phone frame, AI ads plain and full-bleed |
| **Marquee** | Industries strip, slow constant speed, pauses on hover, static when motion is reduced |
| **Clock** | "Ahmedabad 14:32", tabular numbers, updates each minute |
| **Form fields** | `--surface` fill, 1 px `--line-strong` border, 10 px radius, label above, visible focus ring |
| **Toast** | Bottom center, `--surface`, 3 s |
| **Cursor** | Desktop mouse only. 12 px dot, grows to 72 px with a sentence-case label on media ("Play", "Drag", "View") |
| **Footer** | Big email (click to copy), WhatsApp, Instagram, LinkedIn, local time, theme and motion toggles |

**Focus ring:** 2 px `--accent` outline, 3 px offset, on every interactive element.
**Touch targets:** at least 44 × 44 px.

---

## 7. 3D business card stage (hero)

- Card model: rounded rectangle, ratio 1.586 : 1, thin edge, slight bevel.
- Front and back textures come from Dax's real cards (3–4). Switcher below the stage; switching flips the card around its vertical axis (600 ms).
- Lighting: one soft key light plus an environment map; subtle idle float (±4 px, 6 s loop).
- Background of the stage is transparent so the page color shows through.
- Loads after first paint. Pauses rendering when off-screen. Shows a static poster of Card A if WebGL fails or on very low-power devices.
- Mobile: tilt and drag by touch; no gyroscope.

---

## 8. Writing rules for the interface

- Plain verbs, sentence case, active voice. A button says exactly what it does.
- The same action keeps the same name everywhere.
- Errors say what happened and how to fix it. They don't apologize.

| Place | Text |
|---|---|
| Hero button | Start a project |
| Chapter link | See the work |
| Email button | Copy email |
| Copy confirmation | Email copied |
| Form submit | Send message |
| Form success | Message sent. Dax will reply by email. |
| Form error (network) | Message not sent. Check your connection and try again, or email daxsoni516@gmail.com. |
| Field error (email) | Enter a valid email address. |
| Theme toggle | Dark / Light |
| Motion toggle | Full motion / Reduced motion |
| 404 | This page doesn't exist. Go to the home page. |

Page copy (hero line, statements) is written in `03-SITEMAP-COPY.md`.

---

## 9. Accessibility inside the design

- Contrast in 2.5 holds in both themes and all four worlds.
- Color is never the only signal: the active world is also named in the chapter title.
- Visible keyboard focus, 44 px targets, semantic landmarks.
- Videos are muted, have posters, and have text alternatives.

---

## 10. Decisions (answered by Dax)

1. **Fonts:** option A, Bodoni Moda (display) + Newsreader (text and UI). Fraunces was the alternate and is not used.
2. **Four worlds, colors, and motion:** approved as written.

**Next step:** write `03-SITEMAP-COPY.md`.
