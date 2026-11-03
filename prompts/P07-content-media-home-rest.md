# P07: Content model, media scripts, rest of Home

**Read first:** `RULES.md`, `docs/04-ARCHITECTURE.md` (sections 5, 9), `docs/03-SITEMAP-COPY.md` (sections 2.8 to 2.12), `docs/content-inventory-fill-in.md` (Dax's filled version, if it exists).
**Depends on:** P06 done.

## Goal
One typed project list that feeds the whole site, the scripts that prepare media, and the remaining Home sections.

## Do
1. `content/projects.ts`: the `Chapter`, `MediaRef`, and `Project` types exactly as in `04` section 5. Fill the list from Dax's inventory. **If the inventory is not filled yet**, add 6 placeholder projects (two per chapter for ads, websites, cards; one for trading) with titles marked `TODO` and no invented descriptions. Add helper functions: `projectsByChapter`, `featuredProjects`, `projectBySlug`.
2. Make Home sections use this list where they show projects (the media in the chapters may keep using placeholders until real files exist; switch them to the list when files exist).
3. Install exact versions of `sharp` (dependency) and `playwright` (dev dependency). Then `npx playwright install chromium`.
4. Scripts in `scripts/` (Node, `.mjs`):
   - **check-content.mjs:** fails the build if: a media file in `projects.ts` does not exist; a video is over 8 MB; a video has no poster; any `alt` is empty; or any value contains `TODO`. Print a clear list. Make `npm run check:content` run it, and add it to `prebuild` **only after** Dax confirms real content is in (until then it only warns; add a `--strict` flag for P11).
   - **optimize-media.mjs:** reads originals from `media-src/<chapter>/` (git-ignored). Videos: ffmpeg, 720p, H.264, no audio, fast-start, target 8 MB or less (raise CRF or report if over); also write a poster `.webp` from the 1-second frame. Images: `sharp`, WebP at widths 640, 1280, 1920, plus a tiny blur placeholder string. Outputs go to `public/media/<chapter>/`. Use this video command as the base:
     `ffmpeg -i in.mp4 -vf "scale=-2:720" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an out.mp4`
   - **capture-screens.mjs:** for every project with `liveUrl` in the websites chapter, use Playwright to save a desktop shot (1440 x 900) and a mobile shot (390 x 844) to `public/media/websites/`. Skip projects that already have a hand-made screenshot.
5. Components in `components/media/`: **ResponsiveImage** (srcset from the sizes above, blur placeholder, required `alt`). Update **BrowserFrame** and **PhoneFrame** to show real images.
6. Home sections in `components/home/` (text from `03` sections 2.8 to 2.12):
   - **SelectedWork** (Emerald): numbered rows (number, title, type, year) from `featuredProjects`. On desktop with a mouse, hovering a row shows a cover preview that follows the cursor; the row title shifts 8 px. On touch devices the row simply opens the case study. Link "See all work" to `/work/`.
   - **Process** (numbered 1 to 4).
   - **Industries** marquee. Slow, pauses on hover, static in reduced motion.
   - **AboutTeaser** (text, credential line, link "Read more" to `/about/`, headshot placeholder).
   - **ContactCta** ("Have a project in mind?", buttons "Start a project" and "Copy email", links).
7. Add them to `app/page.tsx` after TradingLab. Footer stays from P02.

## Files you may create or edit
`content/projects.ts`, `content/copy/home.ts`, `components/home/*`, `components/media/*`, `scripts/*`, `package.json`, `app/page.tsx`.

## Do NOT
- Invent project descriptions, years, or client names.
- Create chapter pages, `/work`, or case studies (P08).
- Put project data or copy inside components.

## Done check
- [ ] `npm run check:content` runs and lists what is still missing.
- [ ] Put one test video in `media-src/ai-ads/` and run `optimize-media`: output is 8 MB or less with a poster.
- [ ] `capture-screens` works for one live URL.
- [ ] Home now runs from the hero down to the footer. Selected work preview follows the cursor on desktop only.
- [ ] No console errors; `npm run build` passes.
- [ ] Commit message: `P07: content model, media scripts, remaining home sections`.
