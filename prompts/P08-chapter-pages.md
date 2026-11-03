# P08: Chapter pages, case studies, /work, chapter transition

**Read first:** `RULES.md`, `docs/01-REQUIREMENTS.md` (FR-07, FR-18, FR-19), `docs/03-SITEMAP-COPY.md` (sections 3 and 4), `docs/02-DESIGN-SYSTEM.md` (sections 2, 5, 6).
**Depends on:** P07 done.

## Goal
The four chapter pages, the case study template, the `/work` index, and the color-fill transition when clicking a chapter link.

## Do
1. Put the text from `03` sections 3 and 4 into `content/copy/chapters.ts` and `content/copy/work.ts`.
2. `app/[chapter]/page.tsx`: `generateStaticParams` for the four chapters, `dynamicParams = false`, `params` awaited. The page sets `data-world` itself so it opens in the right color. Layout: giant italic chapter title, intro, "what I make" list, "Projects" gallery of **only that chapter**, call-to-action band, "Also see" row to the other three chapters.
   - `ai-ads`: gallery uses SidewaysShowcase (FR-21).
   - `websites`: browser-frame grid. Each opens the live site or its case study.
   - `digital-cards`: phone-frame row. "Open live card" button on each.
   - `trading`: TrendlineDemo first, then screenshots.
3. `app/[chapter]/[slug]/page.tsx`: case study template from `03` section 3 (cover, details row, problem, what I made, result, link, "Back to [chapter name]", next project). Static params from `projects`. No invented result text: if a field is empty, hide that block.
4. `app/work/page.tsx`: title, intro, filter buttons (All and the four chapters, real buttons with `aria-pressed`), numbered list of all projects, empty-filter message. Filtering is client-side. The URL does not need to change.
5. **TransitionLink (FR-19)** in `components/layout/`: for links to a chapter page, play a full-screen fill in the target chapter's `--bg` color, then navigate; the new page removes the fill. Reduced motion: navigate instantly. Use it for the chapter links on Home and for the menu's chapter links.
6. Make sure the same project list drives Home, chapter pages, and `/work`.

## Files you may create or edit
`app/[chapter]/*`, `app/work/page.tsx`, `content/copy/chapters.ts`, `content/copy/work.ts`, `components/layout/TransitionLink.tsx`, `components/home/*` and `components/layout/MenuOverlay.tsx` (only to switch chapter links to TransitionLink), `app/globals.css` (page styles only).

## Do NOT
- Add click-to-play or lightboxes.
- Change the design tokens or the Home order.
- Add new dependencies.

## Done check
- [ ] `/ai-ads/`, `/websites/`, `/digital-cards/`, `/trading/` each show only their own projects, in their own color.
- [ ] Clicking a chapter link fills the screen in that chapter's color, then the page opens already in that color. No flash of the wrong color. Reduced motion: instant.
- [ ] A case study page opens at `/<chapter>/<slug>/` and the back link works.
- [ ] `/work/` filters work with keyboard and mouse.
- [ ] Unknown paths show the 404 page.
- [ ] `npm run build` creates a file for every chapter and every project.
- [ ] Commit message: `P08: chapter pages, case studies, work index, transition`.
