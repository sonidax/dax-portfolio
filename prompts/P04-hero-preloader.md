# P04: Hero and preloader

**Read first:** `RULES.md`, `docs/02-DESIGN-SYSTEM.md` (sections 3, 4 wireframes, 5), `docs/03-SITEMAP-COPY.md` (sections 2.1, 2.2), `docs/04-ARCHITECTURE.md` (section 7).
**Depends on:** P03 done.

## Goal
The first screen: preloader, then the hero with the giant DAX SONI wordmark that sharpens as you scroll. The 3D card area is a placeholder box (P05 fills it).

## Do
1. `content/copy/home.ts`: preloader and hero text from `03` sections 2.1 and 2.2. Use hero line **A**: "Websites, AI ads, and digital cards, built on purpose."
2. `components/home/Hero.tsx` following the desktop and mobile wireframes in `02` section 4:
   - Left: hero line (statement style), role line, "Ahmedabad" + live clock (reuse Clock), primary button "Start a project" (to `/contact`).
   - Right: a placeholder box labeled "3D card goes here" with room for the switcher below it.
   - Bottom: the full-width DAX SONI wordmark. Scroll cue "Scroll".
   - On phones: wordmark on **two lines** (DAX / SONI), then the card box, then the text, with "Start a project" fixed to the bottom of the screen.
3. **Wordmark sizing.** Fit it to the container width. Start from `clamp(4.5rem, 21vw, 22rem)` from `02`, but **measure**: at the widest state (weight 900, highest optical size) it must not overflow at 360, 768, 1024, and 1440 px. Use a fit-to-width method (measure and scale, or SVG text) if the clamp is not enough. **Report the final size rule** so `02` can be updated.
4. **Sharpening on scroll.** In the first screen of scroll, scrub the wordmark from weight 500 to 900 and from the font's lowest to highest optical size, using `font-variation-settings`. Read the real min and max of the optical-size axis from the installed font; do not assume. Only on desktop width with motion `full`. Otherwise show the final sharp state.
5. `components/layout/Preloader.tsx`:
   - Shows once per session (`sessionStorage`). Never in reduced motion.
   - Full-screen panel in the Emerald dark colors. DAX SONI sharpens from sturdy to razor-sharp while a counter goes 0 to 100. Total time 1.8 seconds at most. Then the panel slides up.
   - **If JavaScript fails, the page must still be usable**: the preloader is hidden by default and only turned on by script.
   - Nothing else on the page animates on load.
   - Mark the panel `aria-hidden` and make sure it does not trap focus.
6. Use the Hero in `app/page.tsx` (replace the stub). Set `data-world="web"` (Emerald) for the hero.

## Files you may create or edit
`content/copy/home.ts`, `components/home/Hero.tsx`, `components/layout/Preloader.tsx`, `app/page.tsx`, `app/globals.css` (hero and preloader styles only).

## Do NOT
- Add the 3D card, the other Home sections, or the statement section.
- Change the nav, footer, or tokens.
- Add libraries.

## Done check
- [ ] First visit: preloader plays once, about 1.8 s, then the hero is in place. Reload in the same tab: no preloader.
- [ ] Turn off JavaScript in dev tools: the hero still shows and works.
- [ ] No horizontal overflow at 360, 768, 1024, 1440, 1920 px. Report the final wordmark size rule.
- [ ] Scrolling the first screen sharpens the wordmark (desktop). On phones it shows the sharp state with no animation.
- [ ] Reduced motion: no preloader, no sharpening, final state shown.
- [ ] The "Start a project" button works on desktop and is fixed at the bottom on phones.
- [ ] Commit message: `P04: hero and preloader`.
