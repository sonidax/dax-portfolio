# P05: 3D card stage (hero)

**Read first:** `RULES.md`, `docs/02-DESIGN-SYSTEM.md` (section 7), `docs/01-REQUIREMENTS.md` (FR-08), `docs/04-ARCHITECTURE.md` (section 8).
**Depends on:** P04 done.

## Goal
The interactive 3D business card in the hero, with 3 to 4 switchable cards. It must load late, pause when off-screen, and have a static fallback.

## Do
1. Install exact versions of `three`, `@react-three/fiber` (v9), `@react-three/drei` (v10), and `@types/three`. If the build complains about three.js modules, add `transpilePackages: ['three']` in `next.config.ts` and report it.
2. `content/cards.ts`: a typed list of cards: `id`, `label` (use `TODO` for now), `front` and `back` image paths, `kind: 'real' | 'demo'`, `liveUrl?`. Add 4 placeholder entries. If a texture file is missing, `CardModel` uses a flat material in the current `--accent` color and shows the label "Placeholder".
3. Components in `components/three/`:
   - **CardStage:** loaded with `next/dynamic` (`ssr: false`) **after first paint** (for example after the hero mounts, using `requestIdleCallback` with a timeout fallback). Transparent canvas (`gl={{ alpha: true }}`), `dpr={[1, 2]}`.
   - **CardModel:** a rounded rectangle, ratio 1.586 : 1, thin edge, slight bevel. Front and back textures. Idle float of plus or minus 4 px over 6 seconds.
   - **CardSwitcher:** real `<button>`s with each card's label; the active one is clear. Switching flips the card around its vertical axis in 600 ms. Arrow keys also switch when the stage has focus.
   - **StaticCardFallback:** shows the first card's front image (or the placeholder) with the switcher still working.
4. Interaction: tilt toward the pointer (plus or minus 12 degrees), drag to rotate with inertia, spring back to rest. Touch works the same.
5. **Lighting:** a procedural environment built from `Lightformer` shapes plus one soft key light. Do **not** use drei `Environment` presets and do not load any remote file. If you want an HDR, it must be a small file inside `public/`.
6. **Performance:** use `IntersectionObserver` to set the frame loop to `never` while the stage is off-screen. Use the fallback when WebGL is not available or when `navigator.hardwareConcurrency` is 2 or less.
7. When `kind` is `demo`, show the small label "Demo design" under the card.
8. Reduced motion: no idle float and no inertia. Drag and tilt by the visitor still work.
9. Replace the placeholder box in `Hero.tsx` with `CardStage` (and the switcher below it). Keep everything else in the hero.

## Files you may create or edit
`content/cards.ts`, `components/three/*`, `components/home/Hero.tsx` (placeholder box only), `next.config.ts` (only `transpilePackages` if needed), `package.json`.

## Do NOT
- Load any remote model, texture, or HDR.
- Add post-processing, bloom, shadows, or extra effects.
- Create a second 3D scene anywhere else.
- Touch other Home sections.

## Done check
- [ ] The card appears after the page is already visible. The first paint is not blocked.
- [ ] Network tab: no requests to other hosts.
- [ ] Drag, tilt, switch cards, flip animation: all smooth. Keyboard arrows and buttons work.
- [ ] Scroll the hero out of view: the render loop stops (check with the browser performance tool or a log).
- [ ] Disable WebGL (browser flag or dev tools): the static fallback shows.
- [ ] Reduced motion: no float, no inertia.
- [ ] Non-hero routes do **not** download the three.js chunk.
- [ ] Commit message: `P05: 3D card stage`.
