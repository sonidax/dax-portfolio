# RULES.md: read this before every task

Project: **Dax Soni portfolio** (agency: Vertex360). Built with Next.js 16, TypeScript, Tailwind, GSAP, Lenis, React Three Fiber. Static export. Hosted on Cloudflare Pages.

The plan lives in `docs/`. If two files disagree, this order wins:
`01-REQUIREMENTS.md` > `02-DESIGN-SYSTEM.md` > `03-SITEMAP-COPY.md` > `04-ARCHITECTURE.md`.
If a phase prompt disagrees with this file, follow this file and report the conflict.

## 1. Change only what the prompt asks (most important)
- Do the task in the phase prompt. Nothing extra.
- No unrequested refactors, renames, reformatting, new features, new pages, or "improvements".
- Do not edit files outside the list in the prompt. If another file looks wrong, **report it at the end. Do not fix it.**
- Do not add dependencies that the prompt does not list. Pin exact versions (no `^` or `~`).
- Do not delete files or folders without asking first.
- If something is unclear or the prompt cannot be done as written, stop and ask. Do not guess.

## 2. No invented content
- Never invent copy, names, numbers, results, client names, testimonials, prices, or claims.
- All text comes from `content/` (which comes from `03-SITEMAP-COPY.md`). All projects come from `content/projects.ts`.
- Components contain **no hard-coded copy and no project data**.
- Missing media or text: show a clearly labeled placeholder (`PlaceholderMedia`, or the text `TODO`). Never use stock images or fake lorem text.

## 3. Design rules (from `02-DESIGN-SYSTEM.md`)
- Colors only from CSS variables (`--bg`, `--surface`, `--line`, `--line-strong`, `--text`, `--muted`, `--accent`, `--accent-ink`). No hex values in components.
- Fonts only through `next/font`: Bodoni Moda (display, 28 px and up) and Newsreader (everything else). No other font family. No plain sans-serif.
- Sentence case for all labels and buttons. The DAX SONI wordmark is the only all-caps text.
- No emojis, no decorative gradients, no box shadows (except inside the 3D scene).
- Numbers (01, 02...) only in: menu index, the 3 chapter markers, Selected Work list, Process steps.
- Radii: buttons pill, inputs 10 px, media frames 16 px, full-bleed media 0.

## 4. Motion rules
- Respect `data-motion` on `<html>` (`full` or `reduced`) everywhere. Reduced motion means no Lenis, no pinning, no scrub, no preloader, no marquee movement, no custom cursor.
- Use `useGSAP` from `@gsap/react` so animations clean up. Use `gsap.matchMedia()` for desktop-only and motion-only effects.
- Animate `transform`, `opacity`, `clip-path`, and CSS variables only. Do not animate layout properties.
- No scroll-jacking, no auto-playing sound, no fade-up on every section.

## 5. Accessibility
- Semantic landmarks, one `h1` per page, visible focus ring (2 px `--accent`, 3 px offset), touch targets at least 44 x 44 px.
- Every image and video has `alt` text or an equivalent label. Toasts and form results use `aria-live`.
- Dialogs (menu) trap focus and close with Escape.

## 6. Security (basic, no authentication)
- No login, accounts, or admin. No database.
- No secrets in client code or in git. Local secrets go in `.env.local` and `.dev.vars` (both git-ignored). Production secrets go in the Cloudflare dashboard.
- No `dangerouslySetInnerHTML` except the one theme/motion script in `app/layout.tsx`.
- Validate all form input on the client and again in the function.

## 7. Code style
- TypeScript strict. No `any`. Named exports. Small components. One component per file.
- Server components by default. Add `"use client"` only where needed (state, effects, GSAP, 3D).
- In Next.js 15 and newer, route `params` is async. Await it.
- Keep comments short and only where the code is not obvious.

## 8. After every phase
1. Run `npm run lint`, `npm run typecheck`, `npm run build`. All must pass.
2. Run the "Done check" in the phase prompt and report each item as pass or fail.
3. One git commit for the phase. Message format: `P03: smooth scroll and motion engine`.
4. Reply with: files created, files edited, what to look at in the browser, anything skipped, anything that looked wrong but was not touched.

## 9. Quality bar (read this every time)
The site must feel like an award-winning studio portfolio, in the spirit of laures.design and auge-xp.com (type-led, restrained, confident motion), not like a template.
- Restraint: few elements per screen, big type, a lot of space. Remove anything that does not earn its place.
- Weighty motion: slow, eased (use the tokens in 02), small amplitudes. No bouncing, no cartoon effects, no random sparkle.
- Finished details: every interactive element has hover, focus, active, and disabled states. No layout jumps, no flash of unstyled content, no media that pops in.
- Consistent rhythm: spacing from the scale only, one grid, aligned baselines.
- Performance is quality: 60 fps on a mid-range phone. If an effect drops frames, simplify it and report it.
- When unsure between "more" and "cleaner", choose cleaner.
- Never copy another site's code, text, or assets. References are for feel only.
