# 01 — Requirements: Dax Soni Portfolio (Vertex360)

**Status:** v3. Chapter pages added and budget field removed at Dax's request. Depends on `00-BRIEF.md` v2.
**Rule for every step:** change only what is asked. No extra features, no refactors, no "improvements".

---

## 1. Pages (routes)

| Route | Purpose |
|---|---|
| `/` | Home: the full scroll story (sections below) |
| `/work` | Index of all projects (numbered list, filter by chapter) |
| `/ai-ads` | Chapter page: only AI ads and content (Indigo) |
| `/websites` | Chapter page: only websites and web apps (Emerald) |
| `/digital-cards` | Chapter page: only digital business cards (Saffron) |
| `/trading` | Chapter page: only finance and trading systems (Cyan) |
| `/[chapter]/[slug]` | Case study template, nested under its chapter (example: `/ai-ads/royal-collection`) |
| `/about` | Story, services, credentials |
| `/contact` | Contact form + direct channels |
| `/privacy` | Short privacy note (analytics is cookieless) |
| `404` | Custom, on-brand |

## 2. Home sections (in order)

1. **Preloader**: brand mark + counter. Plays once per session.
2. **Hero**: giant DAX SONI wordmark, role line (Founder of Vertex360), live India time, scroll cue, CTA *Start a project*, and the **interactive 3D business card demo** (3–4 of Dax's real cards, switchable).
3. **Statement**: one big sentence on what Vertex360 does.
4. **Chapter 01, AI Ads & Content**: full-bleed video/image reel with caption. Links to `/ai-ads`.
5. **Chapter 02, Web Design & Development**: browser-frame previews of client sites + stack line. Links to `/websites`.
6. **Chapter 03, Digital Business Cards**: gallery of Dax's real cards (clients and family) as live links/screens + "get yours" CTA. The 3D card viewer itself lives in the hero (item 2), so only one 3D scene loads. Links to `/digital-cards`.
7. **Finance & Trading Lab**: the TradingView + MCP system (current project), a short "what I build" line, and the sample-chart demo (FR-20). Links to `/trading`.
8. **Selected Work**: numbered list (01 / 0X) with cover, tags, hover preview.
9. **Process**: 3–4 steps (Discover → Design → Build → Launch).
10. **Industries strip**: marquee (startups, healthcare, real estate, retail, creators).
11. **About teaser**: short bio + credentials.
12. **Contact CTA + footer**: email copy button, social links, local time.

## 3. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Smooth scrolling (Lenis) that does not break anchor links or keyboard scrolling |
| FR-02 | Scroll-triggered reveals and pinned chapters (GSAP ScrollTrigger) |
| FR-03 | Preloader, skipped on repeat visits in the same session |
| FR-04 | Custom cursor on desktop only; hidden on touch devices |
| FR-05 | Numbered nav + full-screen menu overlay, keyboard accessible |
| FR-06 | Live clock in `Asia/Kolkata` time zone |
| FR-07 | Case study template: cover, role, tags, year, problem/solution/result, media, back link to its chapter, next-project link |
| FR-08 | **Hero demo:** 3D business card (React Three Fiber), drag/tilt, switch between 3–4 of Dax's real cards, static image fallback when WebGL is unavailable |
| FR-09 | Video: muted, looped, lazy-loaded, with a poster image; pauses off-screen |
| FR-10 | Contact form: name, email, project type (Website / AI ads / Digital card / Instagram / Other), message. Sends to email via a serverless route. Clear success and error states |
| FR-11 | Copy-to-clipboard for email with visual confirmation |
| FR-12 | Direct links: LinkedIn, Instagram, email, WhatsApp |
| FR-13 | SEO: titles, meta, OG/Twitter images, `sitemap.xml`, `robots.txt`, JSON-LD (Person + Organization) |
| FR-14 | Motion toggle in the footer/menu; `prefers-reduced-motion` disables heavy animation |
| FR-15 | Mobile-first responsive layout (360 px and up) |
| FR-16 | Custom 404 page |
| FR-17 | **Theme toggle:** dark and light, default dark, choice remembered in localStorage (still no cookies). Both themes use the same hue family (e.g. green: deep/black-green in dark, light greens in light). No flash of the wrong theme on load. Both themes meet the contrast targets |
| FR-18 | **Chapter pages:** four pages (`/ai-ads`, `/websites`, `/digital-cards`, `/trading`), each in its own color world, with an intro, a "what I make" list, a media-first gallery of only that category, a call to action, and links to the other chapters. Each project is entered once with a chapter tag; Home, the chapter pages, and `/work` all read the same list |
| FR-19 | **Chapter transition:** clicking a chapter link fills the screen with that chapter's color, then the chapter page opens already in that color. With reduced motion it is an instant page change |
| FR-20 | **Trading demo:** an illustrative chart on Home and `/trading`. The visitor picks a command (Analyze chart, Draw trendline, Reset) and lines draw on a sample chart. Uses made-up sample data labeled "Sample chart. Not real market data." No live market data and no connection to TradingView |
| FR-21 | **Sideways showcase:** in Chapter 01 on Home and on the `/ai-ads` page, scrolling down moves the AI videos and AI post images sideways in a pinned section (desktop only). Rows can alternate direction: left to right, then right to left. On mobile and with reduced motion it becomes a normal swipeable row |

## 4. Non-functional requirements

**Performance**
- Mobile Lighthouse Performance ≥ 85; LCP < 2.5 s on 4G
- Images in WebP/AVIF; videos MP4/WebM, compressed, ≤ 8 MB each, lazy-loaded
- 3D scene loads only when its chapter is near the viewport

**Accessibility (WCAG 2.2 AA basics)**
- Keyboard navigation, visible focus rings, semantic landmarks
- Alt text on all media; text contrast ≥ 4.5:1 **in both themes**
- Motion never required to read content

**Browsers:** latest Chrome, Safari, Firefox, Edge; iOS Safari; Android Chrome.

## 5. Security (basic only, no authentication)

- **No login, no accounts, no admin panel, no user database.**
- HTTPS only (Cloudflare default).
- Security headers: Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, frame-ancestors, Permissions-Policy.
- Contact form: server-side validation, honeypot field, simple rate limit, email API key in environment variables only (never in client code).
- No cookies; cookieless analytics only (e.g. Cloudflare Web Analytics).
- Pin dependency versions; run `npm audit` before launch.

## 6. Content inventory (needed from Dax)

| Item | Status |
|---|---|
| High-res headshot (2–3 poses) | TBD |
| VERTEX360 logo/wordmark (SVG) | TBD |
| AI content: commercial ads, videos, AI images/posts (incl. "The Royal Collection", on-camera AI video) | Have, Dax to send |
| UGC-style ad samples | TBD |
| Client websites: screenshots + 2–3 lines each | Have, Dax to send |
| Digital business card demos (3–4: clients and family) | Have, Dax to send |
| Finance/trading projects: screenshots or short write-up | Dax to send |
| Testimonials (optional) | TBD |
| Instagram handle | Dax to send |
| WhatsApp number | Dax to send |
| Domain name | Parked, decide later |

## 7. Out of scope for v1

Authentication, CMS/admin, blog, e-commerce or payments, multi-language, chatbot, built-in booking system (use an external link if needed).

## 8. Tech (approved by Dax, details in `04-ARCHITECTURE.md`)

Next.js (App Router) + TypeScript, Tailwind, GSAP + ScrollTrigger, Lenis, React Three Fiber + drei, content in local TS/MDX files (no CMS), static export, Resend for the form (serverless function), deployed on Cloudflare Pages.

## 9. Definition of done (v1)

- All pages in section 1 live on the production domain
- All FR items pass on desktop and a real phone
- Lighthouse targets in `00-BRIEF.md` met
- Light and dark themes both pass contrast checks, and the toggle works on every page
- Contact form tested end to end
- No console errors; `npm audit` clean of high/critical issues

## 10. Decisions (answered by Dax)

1. Finance & Trading Lab: **included** (section 7 of Home).
2. Selected Work projects: **Dax will send the list.**
3. 3D card: **a demo, not just a chapter.** Placed in the hero, with 3–4 of his real cards.
4. Chapter pages: **added**, one page per chapter (FR-18, FR-19).
5. Contact form: **no budget field.**
6. Finance & Trading Lab: the "label your items" slots are **removed**. A sample-chart demo (FR-20) and a "what I build" line are added instead.

---

**Next step:** `04-ARCHITECTURE.md`.
