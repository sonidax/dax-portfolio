# P03: Smooth scroll, motion engine, world controller

**Read first:** `RULES.md`, `docs/02-DESIGN-SYSTEM.md` (sections 2.2, 2.6, 5), `docs/04-ARCHITECTURE.md` (sections 6, 7).
**Depends on:** P02 done.

## Goal
The motion foundation: smooth scrolling, one shared clock with GSAP, and the page color drifting between the four worlds as sections scroll by.

## Do
1. Install exact versions of `gsap`, `@gsap/react`, `lenis`. (Check the Lenis package name and import path in its current docs before using it.)
2. `lib/motion.ts`: register `ScrollTrigger` once (client only), export the easing and duration tokens from `02` section 5.
3. `lib/lenis.ts` + `components/layout/SmoothScrollProvider.tsx`:
   - Create Lenis only when `data-motion="full"`. Native touch scrolling stays on.
   - Sync with GSAP exactly like this:
     ```ts
     lenis.on('scroll', ScrollTrigger.update);
     gsap.ticker.add((time) => lenis.raf(time * 1000));
     gsap.ticker.lagSmoothing(0);
     ```
   - Destroy Lenis and remove the ticker callback when motion switches to `reduced` (watch the `data-motion` attribute) and on unmount.
   - Expose a hook to stop and start scrolling (used by the menu while open). Hook the menu into it.
   - Make anchor links and "scroll to top" use Lenis when active.
4. `lib/world.ts`: the four worlds and hues from `02` section 2.2 (`web` 158, `ads` 272, `cards` 78, `lab` 215).
5. `components/layout/WorldController.tsx` (client):
   - Find all elements with `data-world` on the page.
   - For each section boundary, create a ScrollTrigger that tweens the CSS variable `--h` on `<html>` to that section's hue over about 30% of the viewport, taking the **shortest way around** the hue wheel.
   - Use `gsap.matchMedia()`: with motion `full` and width of 1024 px or more, scrub the tween. Otherwise (small screen or reduced motion) **set** the hue at the section boundary without tweening.
   - Kill all triggers on unmount and on route change so nothing doubles up.
6. Wrap the app in `SmoothScrollProvider` in `app/layout.tsx`. Add `WorldController` where pages with several worlds use it (not on every page).
7. **Temporary** test route `app/dev-motion/page.tsx`: four tall sections with `data-world` set to web, ads, web, cards, lab, each with a big heading and some text.

## Files you may create or edit
`lib/motion.ts`, `lib/lenis.ts`, `lib/world.ts`, `components/layout/SmoothScrollProvider.tsx`, `components/layout/WorldController.tsx`, `app/layout.tsx` (provider only), `components/layout/MenuOverlay.tsx` (scroll lock only), `app/dev-motion/page.tsx`, `package.json`.

## Do NOT
- Build the hero, pinning, the sideways showcase, or any section animation.
- Change the tokens or colors from P01.
- Use `ScrollTrigger` without `useGSAP` or cleanup.

## Done check
- [ ] On `/dev-motion/` the scroll is smooth, and the page color drifts as each section arrives.
- [ ] Switch to **Reduced motion**: smooth scrolling is gone, and the color changes at the section boundary with no animation.
- [ ] At phone width, the color changes at boundaries with no tween.
- [ ] Open the menu: page scroll stops. Close it: scroll works again.
- [ ] Navigate away and back several times: no duplicate triggers, no console warnings.
- [ ] Look at the middle of a hue change. Report honestly if it looks muddy. (If so, the plan is to crossfade two background layers instead.)
- [ ] Commit message: `P03: smooth scroll and motion engine`.
