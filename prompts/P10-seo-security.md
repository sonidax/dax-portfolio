# P10: SEO, share image, security headers

**Read first:** `RULES.md`, `docs/03-SITEMAP-COPY.md` (section 8, SEO), `docs/04-ARCHITECTURE.md` (sections 11, 12).
**Depends on:** P09 done.

## Goal
Titles, descriptions, share previews, structured data, sitemap, robots, security headers, and cache headers.

## Do
1. `content/copy/seo.ts`: titles and descriptions for every page from `03` section 8 (including the four chapter pages). Titles are used **exactly as written** (they already contain "| Dax Soni").
2. `app/layout.tsx`: `metadataBase` from `NEXT_PUBLIC_SITE_URL` (fallback `http://localhost:3000`), Open Graph and Twitter card (`summary_large_image`), default image `/og/default.png`. Each route exports `generateMetadata` (or `metadata`) with its title, description, and canonical path. Case study pages use the project title and summary.
3. `components/seo/JsonLd.tsx`: JSON-LD for **Person** (name Dax Soni, jobTitle "Founder, Vertex360", url, sameAs: LinkedIn, and Instagram only if set) and **Organization** (Vertex360, founder Dax Soni, location Ahmedabad, India). Put it in the layout. Use `JSON.stringify` and render it as a script tag of type `application/ld+json`. (This is the one place besides the theme script where inline HTML injection is allowed; the content is fixed text, never user input.)
4. `app/sitemap.ts` and `app/robots.ts`, both with `export const dynamic = 'force-static'`. The sitemap lists all pages, chapter pages, and case studies.
5. **Share image:** create a **temporary** route `app/dev-og/page.tsx` that is exactly 1200 x 630 and shows DAX SONI (display font) and the hero line on the Emerald dark colors. Use Playwright to screenshot it into `public/og/default.png`. Then **delete the route**. If Dax has a logo, ask where to place it; do not invent one.
6. **Favicon:** `app/icon.svg` as a simple placeholder monogram "DS" in the display font on the Emerald dark background. Report it as a placeholder until Dax's real logo arrives.
7. **Security headers:** create `public/_headers` with the exact rules from `04` section 11 (security headers + long cache for `/_next/static/*` and `/media/*`). Confirm that after `npm run build` the file exists as `out/_headers`.
8. Do **not** add analytics code. (Cloudflare Web Analytics is switched on in the dashboard during P11.)

## Files you may create or edit
`content/copy/seo.ts`, `app/layout.tsx`, route files (only their metadata exports), `components/seo/JsonLd.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`, `public/og/default.png`, `public/_headers`, temporary `app/dev-og/page.tsx` (then deleted).

## Do NOT
- Change copy, design, or any component other than as listed.
- Add analytics, tracking, or cookies.
- Invent a logo.

## Done check
- [ ] View source of Home, a chapter page, and a case study: correct title, description, canonical, Open Graph tags.
- [ ] `out/sitemap.xml`, `out/robots.txt`, and `out/_headers` exist.
- [ ] JSON-LD validates (paste the page into Google's Rich Results test or schema.org validator after deploy).
- [ ] The share image looks right at 1200 x 630.
- [ ] `app/dev-og` is deleted.
- [ ] Commit message: `P10: SEO, share image, security headers`.
