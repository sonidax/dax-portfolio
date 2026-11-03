# 04 — Architecture: Dax Soni Portfolio

**Status:** v2. Hosting decided by Dax: **Cloudflare Pages**.
**Depends on:** `00` to `03` (all approved), plus `content-inventory-fill-in.md` for assets.
**Rule for every step:** change only what is asked.
**Checked:** Oct 2026 (versions, limits, and licenses below were looked up, not assumed; sources at the end).

---

## 1. Decisions at a glance

| Area | Choice |
|---|---|
| Framework | **Next.js 16** (App Router) + **TypeScript** (strict). Needs Node.js 20 or newer |
| Output | **Static export** (`output: 'export'`): the site is plain files, fast and portable |
| Styling | Tailwind CSS + CSS variables for the color worlds (`02-DESIGN-SYSTEM.md`) |
| Fonts | Bodoni Moda + Newsreader through `next/font/google` (downloaded at build, served from your own site) |
| Motion | **GSAP** (free, including ScrollTrigger) + **Lenis** smooth scroll, kept in sync |
| 3D | **React Three Fiber v9** + drei v10 + three.js (React 19 compatible), loaded only when needed |
| Content | Typed TypeScript files in `content/` (no CMS, no database) |
| Contact form | One serverless function + **Resend** (email) + spam protection |
| Hosting | **Cloudflare Pages** (free, commercial use allowed). Decided by Dax |
| Auth | **None** |

---

## 2. Hosting: decided, Cloudflare Pages (option A)

`00` and `01` said "free-tier hosting (Vercel)". When I checked Vercel's rules:

- Vercel's free **Hobby** plan is **personal, non-commercial use only**. Vercel defines commercial use as any deployment used for the financial gain of anyone involved in making it.
- Your portfolio exists to win paid client work ("Start a project"), so it most likely counts as commercial. That needs **Vercel Pro (about $20 per month per user)**.

| Option | Cost | Allowed for commercial use | Notes |
|---|---|---|---|
| **A. Cloudflare Pages (recommended)** | Free | Yes (no commercial restriction in its terms) | Unlimited bandwidth. Limits: 25 MiB per file, 20,000 files, 500 builds per month. Our videos (≤ 8 MB each) fit |
| B. Vercel Pro | About $20 per month | Yes | Simplest if you already use Vercel everywhere |
| C. Vercel Hobby anyway | Free | **No, against its rules** | Not recommended. The account could be limited |
| (Netlify free) | Free | Yes | 100 GB bandwidth cap |
| (GitHub Pages) | Free | Discouraged for business sites | Not suitable |

Because we export a **static site**, the same build runs on A or B. Switching later is a settings change, not a rewrite. Cloudflare may steer new projects toward its Workers static hosting instead of "Pages"; both host the same static files free, so use whichever Cloudflare recommends on deploy day.

**Decision: A, Cloudflare Pages.** The "Vercel" lines in `00-BRIEF.md` (constraints) and `01-REQUIREMENTS.md` (security, analytics, tech) are updated. The Vercel mentions in `03` and in the `00` pillars table describe the stack Dax builds for clients, so they stay.

**What static export changes (nothing visible for visitors):**
- No server-rendered pages. Not needed: all content is known at build time.
- Image optimization is done **before** build (section 9), not by Next at request time.
- Security headers go in a `_headers` file instead of `next.config`.
- The contact form runs as a separate function (section 10), not a Next route.

---

## 3. Stack and why

| Piece | Why |
|---|---|
| Next.js 16 + React 19 | Routing for 4 chapter pages + case studies, metadata API for SEO, `next/font`. Dax already works in React and TypeScript |
| Static export | Fastest possible load, free hosting, nothing to hack on a server |
| Tailwind + CSS variables | Tokens from `02` live in one CSS file; world and theme switch by changing two attributes |
| GSAP + ScrollTrigger | The standard for scroll-driven motion: pinning, scrub, sideways showcase, wordmark and color-world drift. All GSAP plugins are free, including for commercial use |
| Lenis | Smooth scrolling that works with ScrollTrigger |
| React Three Fiber + drei | The 3D business card, as React components. R3F v9 pairs with React 19 (v9.5 supports React 19.0 to 19.2). If a build error mentions three.js modules, add `transpilePackages: ['three']` |
| Zod | Validates the contact form (same rules in browser and function) |
| Resend | Sends the form to Dax's inbox (free: 3,000 emails per month, 100 per day) |
| Playwright + sharp + ffmpeg | Build-time scripts: screenshots, image sizes, video compression |

Pin exact versions (lockfile + exact numbers in `package.json`). Do **not** copy version numbers from this file; install the current stable ones and record them.

---

## 4. Project structure

```
dax-portfolio/
├─ RULES.md                    Rules for the AI coding tool (written in step 05)
├─ docs/                       00 to 06 plan files live here
├─ app/
│  ├─ layout.tsx               fonts, theme script, providers, skip link
│  ├─ globals.css              tokens from 02 (colors, type, spacing, motion)
│  ├─ page.tsx                 Home (assembles the 12 sections)
│  ├─ not-found.tsx            404
│  ├─ about/page.tsx
│  ├─ contact/page.tsx
│  ├─ privacy/page.tsx
│  ├─ work/page.tsx            all projects, filterable
│  ├─ [chapter]/page.tsx       ai-ads | websites | digital-cards | trading
│  ├─ [chapter]/[slug]/page.tsx   case studies
│  ├─ sitemap.ts, robots.ts    (static)
├─ components/
│  ├─ layout/    Nav, MenuOverlay, Footer, ThemeToggle, MotionToggle, Clock,
│  │             Preloader, Cursor, TransitionLink, WorldController
│  ├─ home/      Hero, Statement, ChapterAds, ChapterWeb, ChapterCards,
│  │             TradingLab, SelectedWork, Process, Industries, AboutTeaser, ContactCta
│  ├─ three/     CardStage, CardModel, CardSwitcher, StaticCardFallback
│  ├─ media/     VideoLoop, ResponsiveImage, BrowserFrame, PhoneFrame, SidewaysShowcase
│  ├─ trading/   TrendlineDemo (sample chart, FR-20)
│  ├─ forms/     ContactForm
│  └─ ui/        Button, TextLink, Marquee, Toast
├─ content/
│  ├─ projects.ts              single source of truth for all work
│  ├─ cards.ts                 the 3D cards (front/back textures, label, real or demo)
│  ├─ site.ts                  name, email, social links, nav items
│  └─ copy/                    text from 03 (home.ts, chapters.ts, about.ts, contact.ts, seo.ts)
├─ lib/        motion.ts, lenis.ts, world.ts, theme.ts, seo.ts, validation.ts
├─ hooks/      useMotionPreference.ts, useMedia.ts, useInView.ts
├─ functions/api/contact.ts    The contact form function (Cloudflare)
├─ public/
│  ├─ media/{ai-ads,websites,digital-cards,trading}/   optimized files
│  ├─ og/                      share image
│  └─ _headers                 security + cache headers
├─ scripts/    optimize-media.mjs, capture-screens.mjs, check-content.mjs
└─ next.config.ts
```

**Rule:** components never contain copy or project data. Text comes from `content/copy/`, work comes from `content/projects.ts`. Changing words or adding a project never means touching a component.

---

## 5. Content model (one list feeds everything)

```ts
type Chapter = 'ai-ads' | 'websites' | 'digital-cards' | 'trading';

type MediaRef = {
  type: 'video' | 'image';
  src: string;            // /media/ai-ads/royal-collection.mp4
  poster?: string;        // required for video
  width: number; height: number;
  alt: string;            // required
};

type Project = {
  slug: string;           // "royal-collection"
  chapter: Chapter;
  title: string;
  type: string;           // "AI ad", "Website", "Digital card", ...
  year: number;
  summary: string;        // Dax's 2–3 lines
  role?: string;
  tools?: string[];
  cover: MediaRef;
  media: MediaRef[];
  liveUrl?: string;
  kind?: 'real' | 'demo'; // cards only; "demo" shows the Demo design label
  featured?: boolean;     // shows in Home "Selected work"
  order: number;
};
```

- Home sections, chapter pages, `/work`, case studies, the sitemap, and SEO all read `projects`.
- `scripts/check-content.mjs` runs before every build and fails if a file is missing, a video is over 8 MB, a video has no poster, or any `alt` is empty.

---

## 6. Routing and rendering

- All routes are generated at build time. `[chapter]` uses `generateStaticParams` with the 4 chapters; `[chapter]/[slug]` uses the projects list. Unknown paths give the 404 page.
- Fixed pages (`/about`, `/contact`, `/work`, `/privacy`) win over `[chapter]` automatically.
- `trailingSlash: true`, so every page is a real `…/index.html` file on any static host.
- **World color:** each section or page carries `data-world="ads|web|cards|lab"`. `WorldController` (client) watches the sections with ScrollTrigger and tweens `--h` on `<html>`. Chapter pages set their world at render, so they open already in the right color.
- **Chapter transition (FR-19):** `TransitionLink` plays a full-screen fill in the target chapter's color, then navigates; the new page removes the fill. With reduced motion it navigates instantly.
- **Theme:** a tiny inline script in `<head>` sets `data-theme` before first paint (localStorage, default dark), so there is no flash. The toggle updates both the attribute and localStorage.
- **Motion preference:** `data-motion="full|reduced"` on `<html>`. Starts from the system setting; the footer toggle overrides it and is remembered. CSS and JS both read this one attribute.

---

## 7. Motion engine

One place sets everything up (`lib/motion.ts`, `lib/lenis.ts`):

```ts
// Lenis and GSAP share one clock
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

- Animations use `useGSAP` (from `@gsap/react`) so they clean up on route change.
- `gsap.matchMedia()` decides what runs:
  - `(min-width: 1024px)` and motion `full`: pinning, sideways showcase (FR-21), wordmark sharpening, hue drift.
  - Smaller screens: normal flow, swipeable rows, hue changes at section boundaries.
  - Motion `reduced`: no Lenis, no pinning, no scrub, no preloader, marquee paused, custom cursor off.
- Easing and durations are the tokens in `02` section 5 (defined once in `lib/motion.ts` and `globals.css`).
- Preloader runs once per session (sessionStorage flag), 1.8 s hard cap.
- Wordmark sharpening uses the font's weight and optical-size axes through `font-variation-settings`.

---

## 8. 3D card stage

- `CardStage` is loaded with `next/dynamic` (`ssr: false`) after first paint. The three.js bundle is large, so it never loads on pages without the stage.
- Card: rounded rectangle (ratio 1.586 : 1) with thin edge. Front and back textures come from `content/cards.ts` (WebP, up to 2048 px wide).
- Pointer tilt (±12°), drag-to-rotate with inertia, spring back; a switcher flips between the 3–4 cards.
- Lighting: do **not** use drei's `Environment` presets. By default they fetch an environment file from an outside server, which breaks our security policy and works badly offline. Use a procedural environment (`Lightformer` shapes) or one small `.hdr` file stored in `public/`.
- `dpr={[1, 2]}`. Rendering pauses when the stage is off-screen (IntersectionObserver). The canvas is transparent, so the page color shows through.
- Fallback: if WebGL is unavailable, or the device is very low-power, show `StaticCardFallback` (poster image of card A with the switcher still working).

---

## 9. Media pipeline

**Originals stay in Google Drive.** Only optimized copies enter the project. Nothing in the live site links to Drive (Drive links are not made for streaming on a website).

| Asset | Process | Output |
|---|---|---|
| **Videos** (ad loops, UGC, product showcases) | `scripts/optimize-media.mjs` runs ffmpeg: 720p, H.264, no audio, fast-start. Target ≤ 8 MB, ideally 8–20 s loops | `public/media/ai-ads/name.mp4` + `name-poster.webp` |
| **Videos with sound** (on-camera) | Autoplay is muted. If it needs sound or is long, upload to YouTube (unlisted) or Vimeo and use a "Watch full video" link | link in `projects.ts` |
| **AI post images** | `sharp` makes WebP/AVIF at 640, 1280, 1920 px plus a tiny blur placeholder | `public/media/ai-ads/…` |
| **Website screenshots** | `scripts/capture-screens.mjs` (Playwright) opens each `liveUrl` and saves desktop (1440 × 900) and mobile (390 × 844) shots. Dax can override with his own images | `public/media/websites/…` |
| **Card artwork** | Dax's front/back PNGs → WebP, 2048 px wide | `public/media/digital-cards/…` |

Example video command (the script wraps this):

```bash
ffmpeg -i input.mp4 -vf "scale=-2:720" -c:v libx264 -crf 26 -preset slow \
  -pix_fmt yuv420p -movflags +faststart -an output.mp4
```

If a file is over 8 MB: raise `-crf` (up to about 30) or trim the loop.

Cloudflare Pages allows 25 MiB per file, so 8 MB videos ship inside the site with no separate storage. If Dax later wants long videos on the site itself, we move them to object storage (such as Cloudflare R2) and point `src` there; nothing else changes.

---

## 10. Contact form flow

```
Browser form (Zod validation)
   → POST /api/contact   (Cloudflare Pages Function: functions/api/contact.ts)
       1. Check Origin is our site
       2. Re-validate with Zod (server side)
       3. Reject if honeypot is filled or form was submitted in < 3 seconds
       4. Verify the Cloudflare Turnstile token (free, privacy-friendly CAPTCHA)
       5. Send a plain-text email through Resend to Dax's inbox (reply-to = visitor)
       6. Return success or a clear error (copy from 03, section 7)
```

- Fields: name, email, project type, message (no budget field).
- Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `CONTACT_TO_EMAIL`) live in the host's environment settings, never in the repo or browser code.
- Plain-text email only, so visitor input cannot inject HTML.
- Resend free plan: 3,000 emails per month and 100 per day, which also acts as a ceiling if someone spams the form. Until a domain is verified in Resend, it only delivers to the address you signed up with. That is fine here because the form emails Dax. Confirm in the Resend dashboard when setting up.
- Fallback if the function fails: the error message shows Dax's email address (copy from `03`).

---

## 11. Security (basic, no authentication)

`public/_headers` (Cloudflare format; the same rules can go in `vercel.json` if we host on Vercel):

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self'; font-src 'self'; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/media/*
  Cache-Control: public, max-age=31536000, immutable
```

- **Honest note on the policy:** static Next.js pages contain small inline scripts, so `script-src` includes `'unsafe-inline'`. It is a practical, normal setting for a static portfolio. We can tighten it later with script hashes if we want.
- If Cloudflare Web Analytics is turned on, add its script and connection hosts to the policy at that time.
- No cookies. Theme and motion choices use localStorage only.
- Pinned dependencies, `npm audit` before launch, no secrets in client code, `.env*` in `.gitignore`.
- 404 page and `robots.txt` are set; there is no admin or login surface to attack.

---

## 12. SEO and analytics

- `generateMetadata` per route, using text from `content/copy/seo.ts` (titles and descriptions from `03`, section 8).
- JSON-LD (Person + Organization) in the layout; `sitemap.ts` and `robots.ts` marked static.
- `NEXT_PUBLIC_SITE_URL` holds the domain (**still to be chosen**). Until then, builds use a placeholder.
- Share image: one 1200 × 630 `public/og/default.png` (DAX SONI + hero line on the Emerald dark background).
- Analytics: a cookieless option only. Cloudflare Web Analytics on Cloudflare, or Vercel Analytics on Vercel.

---

## 13. Performance and accessibility hooks

- Non-3D routes: keep first-load JavaScript small (GSAP core + ScrollTrigger + Lenis only). The 3D chunk loads only for the hero stage, after first paint.
- Videos: `preload="none"` (or `metadata`), start only when in view, pause when out of view, poster always shown first.
- Fonts: preload the display font only; `display: swap`.
- Skip link, visible focus ring, route-change focus reset to the page heading, `aria-live` for toasts and form results.
- Menu is a real dialog with focus trap; the 3D switcher and demo buttons are real buttons.
- QA targets are in `00-BRIEF.md` section 8; the checklist is written in `06-QA-LAUNCH.md`.

---

## 14. Build order (details in `05-BUILD-PHASES.md`)

1. Scaffold: Next.js, TypeScript, Tailwind, fonts, tokens, theme and motion attributes
2. Layout shell: Nav, menu, footer, toggles, clock, skip link
3. Smooth scroll + motion engine + world controller
4. Hero: wordmark sharpening + preloader
5. 3D card stage (hero)
6. Home chapters 01–03, then Trading lab and sample-chart demo
7. Content model + media pipeline scripts + Selected work, Process, Industries, About teaser
8. Chapter pages, case study template, `/work`
9. About, Contact page + form function, privacy, 404
10. SEO, security headers, analytics
11. QA, polish, deploy

Each phase is a separate prompt file with: goal, files to touch, what not to touch, and a done-check.

---

## 15. Needs from Dax

1. ~~Hosting choice~~ Done: Cloudflare Pages.
2. **Domain:** can wait, but needed before launch (canonical links, email sender, SEO).
3. **Node.js 20 or newer** installed on your computer (needed for Next.js 16). Also install **ffmpeg** (for videos).
4. **Accounts (free):** GitHub, Cloudflare, Resend. I will give exact steps in `05`/`06`.
5. **Content:** the filled `content-inventory-fill-in.md`.

---

## 16. Sources checked (Oct 2026)

- Vercel fair use guidelines (Hobby is non-commercial): https://vercel.com/docs/limits/fair-use-guidelines
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits
- React Three Fiber install guide (v9 with React 19): https://r3f.docs.pmnd.rs/getting-started/installation
- R3F v9.5.0 release (React 19.0 to 19.2): https://github.com/pmndrs/react-three-fiber/releases/tag/v9.5.0
- GSAP 3.15 package page (all plugins included in the free package): https://cdn.jsdelivr.net/npm/gsap@3.15.0/README.md
- Resend sending limits: https://resend.com/docs/knowledge-base/resend-sending-limits
- Next.js 16 is the current major (stable since Oct 2025); confirm the exact patch with `npm view next version` at install.
- Not independently verified: Lenis package details and Cloudflare Web Analytics behavior. Confirm when installing.

---

**Next step:** write `05-BUILD-PHASES.md` and the `prompts/` folder.
