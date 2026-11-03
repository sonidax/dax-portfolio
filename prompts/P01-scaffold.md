# P01: Scaffold

**Read first:** `RULES.md`, `docs/02-DESIGN-SYSTEM.md` (sections 2, 3, 5), `docs/04-ARCHITECTURE.md` (sections 1, 3, 4, 6).
**Depends on:** nothing.

## Goal
An empty Next.js 16 + TypeScript project with the design tokens, the two fonts, the dark/light and motion attributes, and the folder skeleton. No real pages yet.

## Do
1. **If `package.json` already exists, Dax already created the project: skip this step** and only check that it uses TypeScript, ESLint, Tailwind, the App Router, no `src/` folder, and the `@/*` alias. If it does not exist, create it in the current folder: `npx create-next-app@latest .` with those same choices. (The folder already contains `docs/` and `RULES.md`. Do not delete them.)
2. Add a `.node-version` file containing `22`.
3. `next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`.
4. Pin exact versions in `package.json` (remove `^` and `~`). Record the installed versions in the final report.
5. `app/layout.tsx`:
   - Load **Bodoni Moda** (variable, `normal` + `italic`, axes `opsz`) as CSS variable `--font-display`, and **Newsreader** (variable, `normal` + `italic`, axes `opsz`) as `--font-text`. Subset `latin`, `display: swap`. Use `next/font/google`.
   - Set `<html lang="en" suppressHydrationWarning>`.
   - Add one inline script in `<head>` that runs before paint: read `localStorage.theme` (default `dark`) and set `data-theme`; read `localStorage.motion` and, if empty, use `prefers-reduced-motion` to set `data-motion` to `full` or `reduced`.
   - Add a skip link ("Skip to content") that is visible on focus.
6. `app/globals.css`: put in the tokens from `docs/02-DESIGN-SYSTEM.md` section 2.6 **exactly** (the `@property --h`, `data-world` hues, `data-theme` dark and light OKLCH values). Add: the type scale from section 3, the spacing scale and radii from section 4, the easing and duration tokens from section 5. Map the tokens into Tailwind's theme so classes like `bg-bg`, `text-text`, `text-muted`, `bg-accent`, `text-accent-ink` work. Base styles: `body` uses `--bg`, `--text`, Newsreader; `h1` to `h2` use Bodoni Moda.
7. Add `color-scheme` that follows `data-theme`.
8. Add a `:focus-visible` style: 2 px `--accent` outline, 3 px offset.
9. Add scripts to `package.json`: `typecheck` (`tsc --noEmit`), `check:content` (prints "not set up yet" for now).
10. Create the empty folder skeleton from `docs/04-ARCHITECTURE.md` section 4 (add `.gitkeep` files).
11. Create a **temporary** page `app/dev-tokens/page.tsx` that shows: the word DAX SONI in the display font, a paragraph in the text font, and four swatch blocks (Emerald, Indigo, Saffron, Cyan) using `data-world`, each showing bg, surface, line, text, muted, accent. Add two plain buttons that switch `data-theme` and `data-world` on `<html>` for testing.
12. `.gitignore`: add `.env*`, `.dev.vars`, `media-src/`, `out/`. Then `git init` and make the first commit.

## Files you may create or edit
Everything needed for the steps above, plus the skeleton folders. Nothing else.

## Do NOT
- Build any real page, nav, footer, or component.
- Add animation libraries (that is P03) or 3D libraries (that is P05).
- Add any font other than the two named.
- Use hex colors in components or pages (the test page uses the variables).

## Done check
- [ ] `npm run dev` shows the token test page. Dark and light switch correctly in all four worlds.
- [ ] DAX SONI shows in Bodoni Moda; the paragraph in Newsreader.
- [ ] Network tab shows **no requests to fonts.googleapis.com or fonts.gstatic.com** (fonts are served from the site itself).
- [ ] Reload with `localStorage.theme = 'light'`: no flash of dark.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass. `out/` is created.
- [ ] Commit message: `P01: scaffold, fonts, design tokens`.
