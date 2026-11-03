# P02: Layout shell

**Read first:** `RULES.md`, `docs/02-DESIGN-SYSTEM.md` (sections 3, 4, 6, 8), `docs/03-SITEMAP-COPY.md` (sections 1, 2.13, 6, 7), `docs/04-ARCHITECTURE.md` (section 4).
**Depends on:** P01 done.

## Goal
The frame of the site: nav, menu overlay, footer, theme toggle, motion toggle, live clock, toast, buttons. Stub pages so every link works.

## Do
1. `content/site.ts`: name "Dax Soni", email `daxsoni516@gmail.com`, LinkedIn `https://www.linkedin.com/in/dax-soni-580aa3321/`, Instagram handle and WhatsApp number as `null` (shown only when set), nav items, the four chapters (slug, title, world) from `03` section 1 and 4.
2. `content/copy/layout.ts`: all text for nav, menu, footer, toggles, toast, 404 from `03`.
3. Components in `components/layout/`:
   - **Nav:** fixed top. Left "Dax Soni" (links home). Links: Work, About, Contact. Right: ThemeToggle, MotionToggle, Menu button. Hides on scroll down and returns on scroll up (native scroll listener for now).
   - **MenuOverlay:** full-screen dialog. Numbered list: 01 Work (with the four chapter links listed under it), 02 About, 03 Contact. Bottom: email (copy), WhatsApp, Instagram, LinkedIn (only the ones that are set). Big links use the display font. Focus trap, Escape closes, restores focus, locks background scroll.
   - **ThemeToggle:** two-state switch labeled Dark / Light. Writes `localStorage.theme` and `data-theme`.
   - **MotionToggle:** labeled Full motion / Reduced motion. Writes `localStorage.motion` and `data-motion`.
   - **Clock:** "Ahmedabad" plus time in `Asia/Kolkata` using `Intl.DateTimeFormat`, tabular numbers, updates every minute. Render only after mount (no hydration mismatch).
   - **Footer:** text from `03` section 2.13, email copy button, links, clock, both toggles, "© 2026 Dax Soni. Privacy".
4. Components in `components/ui/`: **Button** (primary pill filled with `--accent`, secondary pill outline), **TextLink**, **Toast** (bottom center, 3 s, `aria-live="polite"`), **CopyEmailButton** (copies email, shows "Email copied").
5. Stub pages (title only, using the layout): `/about`, `/contact`, `/work`, `/privacy`, `/[chapter]` for `ai-ads`, `websites`, `digital-cards`, `trading` (use `generateStaticParams` and `dynamicParams = false`), and `not-found.tsx` with the 404 text. Set each page's `data-world` for chapter pages.
6. Add `<main id="content">`, the footer, and nav to `app/layout.tsx`.

## Files you may create or edit
`app/layout.tsx`, `app/globals.css` (only if a layout style is missing), the stub pages, `content/site.ts`, `content/copy/layout.ts`, `components/layout/*`, `components/ui/*`, `hooks/useMotionPreference.ts`.

## Do NOT
- Build the hero, Home sections, or any animation beyond the nav hide/show and the toggle transitions.
- Add libraries.
- Remove `app/dev-tokens` (it is removed in P11).

## Done check
- [ ] Every nav, menu, and footer link opens a stub page.
- [ ] Keyboard only: Tab reaches everything in a sensible order. The menu traps focus; Escape closes it and focus returns to the menu button.
- [ ] Theme choice survives a reload with no flash. Motion choice survives a reload.
- [ ] Clock shows India time and does not cause a hydration warning.
- [ ] "Copy email" copies and shows "Email copied".
- [ ] At 390 px wide: no sideways scrolling; nav and menu usable; touch targets at least 44 px.
- [ ] Commit message: `P02: layout shell, nav, menu, footer, toggles`.
