# P06: Home chapters and trading section

**Read first:** `RULES.md`, `docs/02-DESIGN-SYSTEM.md` (sections 2, 4, 5, 6), `docs/03-SITEMAP-COPY.md` (sections 2.3 to 2.7), `docs/01-REQUIREMENTS.md` (FR-09, FR-20, FR-21).
**Depends on:** P05 done.

## Goal
The Statement, Chapters 01 to 03, and the Finance and trading section on Home, with the sideways video showcase and the sample-chart demo. Media is placeholder until real files arrive.

## Do
1. Add the Home text from `03` sections 2.3 to 2.7 to `content/copy/home.ts`.
2. Media building blocks in `components/media/`:
   - **PlaceholderMedia:** a clearly labeled box ("Placeholder: video" or "Placeholder: image") with the right ratio. No stock images.
   - **VideoLoop:** muted, looping, `playsInline`, `preload="none"` (or `metadata`), poster shown first, starts only when in view, pauses when out of view. If the file is missing, render PlaceholderMedia.
   - **SidewaysShowcase (FR-21):** on desktop (1024 px or more) with motion `full`, pin the section; as the visitor scrolls down, the row of media cards moves sideways. A `direction` prop lets a row go left to right or right to left. On phones and in reduced motion, it becomes a normal horizontal swipe row (CSS scroll-snap). Use `gsap.matchMedia()` and `useGSAP`.
3. Home sections in `components/home/`, each wrapped with its `data-world` and a visible `h2`:
   - **Statement** (Emerald).
   - **ChapterAds** "01 / AI ads and content" (Indigo): italic title, sentence, small line, a SidewaysShowcase of 4 to 6 VideoLoop cards (placeholders), link "See the work" to `/ai-ads/`. The cursor label for media is "Play" (visual label only; clicking does **not** open or change anything yet).
   - **ChapterWeb** "02 / Websites and web apps" (Emerald): title, sentence, stack line, a row of BrowserFrame placeholders (build a simple **BrowserFrame** in `components/media/`), link to `/websites/`.
   - **ChapterCards** "03 / Digital business cards" (Saffron): title, sentence, small line, Instagram line, row of **PhoneFrame** placeholders (build a simple PhoneFrame), buttons "Get your card" (to `/contact/`) and "See the work" (to `/digital-cards/`). Do **not** add a second 3D scene.
   - **TradingLab** "Finance and trading systems" (Cyan): title, sentence, "what I build", the featured TradingView and MCP item, the demo, link to `/trading/`.
4. **TrendlineDemo (FR-20)** in `components/trading/`:
   - An SVG sample candlestick chart from a **fixed, made-up data array** in the component's own file.
   - Buttons: Analyze chart, Draw trendline, Reset. "Analyze chart" highlights a few candles; "Draw trendline" draws a line with a stroke draw animation; "Reset" clears.
   - Caption under the chart: "Sample chart. Not real market data."
   - No network calls, no real data. Reduced motion: lines appear instantly. Announce results with `aria-live` (example: "Trendline drawn").
5. Add all sections to `app/page.tsx` in this order after the Hero: Statement, ChapterAds, ChapterWeb, ChapterCards, TradingLab. Add `WorldController` to the page so the color drifts between sections.

## Files you may create or edit
`content/copy/home.ts`, `components/home/*`, `components/media/*`, `components/trading/*`, `app/page.tsx`, `app/globals.css` (section styles only).

## Do NOT
- Add click-to-play, a video lightbox, or any sound. (Click-to-play is proposed FR-22 and is **not approved**.)
- Build Selected work, Process, Industries, About teaser, or the Contact call to action (that is P07).
- Create project data files or scripts (P07).
- Add libraries.

## Done check
- [ ] Scrolling Home: color drifts Emerald → Indigo → Emerald → Saffron → Cyan.
- [ ] Chapter 01 on desktop: scrolling down moves the cards sideways (pinned). On a phone: swipe row.
- [ ] Trading demo buttons work and the caption is visible.
- [ ] Reduced motion: no pinning, no drawing animation, no drift.
- [ ] Videos only play while visible. No sound anywhere.
- [ ] No horizontal page overflow at 390 px. Contrast is fine in dark and light in all four worlds (look at the text on each).
- [ ] Commit message: `P06: home chapters, sideways showcase, trading demo`.
