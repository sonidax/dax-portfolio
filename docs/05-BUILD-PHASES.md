# 05 — Build Phases: Dax Soni Portfolio

**Status:** DRAFT v1.
**Depends on:** `00` to `04` (approved), `RULES.md`, `prompts/P01` to `P11`.
**Rule for every step:** change only what is asked.

This file tells Dax how to run the build. Each phase has its own prompt file in `prompts/`. You paste one prompt at a time into your AI coding tool, test the result, commit, then go to the next.

---

## 1. How to use this (every phase, same routine)

1. **Open the project folder** in VS Code with your AI coding tool.
2. **Open the prompt file** for the phase (example: `docs/prompts/P03-motion-engine.md`). Copy all of it.
3. **Paste it** into the AI tool. The prompt tells it to read `RULES.md` first.
4. **Wait until it finishes.** It must report: files created, files edited, what to look at.
5. **Test it yourself** (the "Done check" at the bottom of the prompt). Run the site with `npm run dev` and open `http://localhost:3000`.
6. **If it works:** the tool makes the git commit. Go to the next phase.
7. **If it broke something:** see section 6 (how to undo). Do not start the next phase until the current one works.

One phase at a time. Never paste two prompts together.

---

## 2. One-time setup before Phase 1 (Dax does this)

### 2.1 On your computer
| Tool | How | Check |
|---|---|---|
| Node.js 20 or newer (use the current LTS) | Download the LTS installer from nodejs.org | `node -v` shows v20 or higher |
| Git | git-scm.com (Windows) | `git --version` |
| ffmpeg (for videos) | Windows: `winget install Gyan.FFmpeg` (or download from ffmpeg.org). Mac: `brew install ffmpeg` | `ffmpeg -version` |
| VS Code + your AI coding tool | You already use VS Code | |

### 2.2 Accounts (all free)
1. **GitHub:** create an account, then a **private** repository called `dax-portfolio`.
2. **Cloudflare:** create an account. You do not need a domain yet.
3. **Resend:** create an account with the email address where you want the form messages. Create an **API key** with "Sending access" only.
4. **Cloudflare Turnstile** (spam protection): in the Cloudflare dashboard, open Turnstile and add a site. You get a **site key** (public) and a **secret key** (private). Add the hostname you get after the first deploy (it ends in `.pages.dev`), and your domain later.

### 2.3 Keys: very important
- **Never paste API keys or secret keys in the chat or in any prompt.**
- Never commit them to git. Local keys go in two files that git ignores: `.env.local` (for the site) and `.dev.vars` (for the contact function).
- Production keys go in the Cloudflare dashboard (Phase 11).

### 2.4 Create the project and put the plan inside (before P01)

Open a terminal (PowerShell on Windows) and run:

```
mkdir dax-portfolio
cd dax-portfolio
npx create-next-app@latest .
```

Answer the questions: **TypeScript** yes, **ESLint** yes, **Tailwind CSS** yes, **`src/` folder** no, **App Router** yes, import alias `@/*`. For anything else, take the default.

Then:
1. Copy this whole `portfolio-plan` folder into the project and rename it to `docs`.
2. Copy `RULES.md` to the **project root** (next to `package.json`) as well.
3. Open the project in VS Code: `code .`
4. You are ready for P01.

---

## 3. The phases

| Phase | Prompt file | What you will see after | Needs from Dax |
|---|---|---|---|
| **P01** | `P01-scaffold.md` | Empty site with fonts, colors, dark/light attributes. A temporary token test page | Nothing |
| **P02** | `P02-layout-shell.md` | Nav, menu, footer, theme and motion toggles, live clock. Stub pages open | WhatsApp number and Instagram handle (can be `TODO`) |
| **P03** | `P03-motion-engine.md` | Smooth scroll and the page color drifting between worlds (test page) | Nothing |
| **P04** | `P04-hero-preloader.md` | Preloader and the hero with the sharpening DAX SONI wordmark | Nothing |
| **P05** | `P05-3d-card-stage.md` | 3D business card in the hero, drag and tilt, card switcher | Card artwork front/back (can start with placeholders) |
| **P06** | `P06-home-chapters.md` | Home chapters 01 to 03, trading section with the sample-chart demo, sideways video showcase | Videos and images (placeholders first) |
| **P07** | `P07-content-media-home-rest.md` | Project data file, media scripts, rest of Home (Selected work, Process, Industries, About teaser, Contact call to action) | Your filled `content-inventory-fill-in.md` |
| **P08** | `P08-chapter-pages.md` | The 4 chapter pages, case studies, `/work`, the chapter color-fill transition | Project content |
| **P09** | `P09-about-contact.md` | About page, working contact form, privacy, 404 | Resend key, Turnstile keys |
| **P10** | `P10-seo-security.md` | SEO tags, share image, sitemap, security headers, analytics | Domain (a placeholder is fine), logo |
| **P11** | `P11-qa-deploy.md` | Final checks, placeholders removed, live on Cloudflare | Domain (when ready) |

---

## 4. When content is needed

- **Do not wait for content to start.** P01 to P05 need none. P06 to P08 build with labeled placeholders.
- Send your filled `content-inventory-fill-in.md` any time before **P07**. It is faster if it arrives before P06.
- Swapping placeholders for real content later is a change in `content/` and `public/media/` only. No component changes.
- `npm run check:content` (added in P07) lists every placeholder still left. P11 requires it to be empty.

---

## 5. Test routine after each phase

Always check these four, besides the phase's own Done check:
1. `npm run dev`: page loads, no red errors in the browser console.
2. Switch **Dark / Light** and **Full / Reduced motion**. Nothing breaks.
3. Resize the window to phone width (about 390 px). Nothing overflows sideways.
4. `npm run build` finishes with no errors.

---

## 6. If the AI tool breaks something

| Situation | What to do |
|---|---|
| You want to see what changed | `git status`, then `git diff` |
| Undo changes in **one file** (not yet committed) | `git checkout -- path/to/file` |
| Throw away **all** uncommitted changes | `git reset --hard HEAD` ⚠ This permanently deletes every change since your last commit. Run `git status` first and be sure |
| The phase was committed but is bad | `git revert HEAD` (makes a new commit that undoes it) |

Because each phase is one commit, you can always return to the last good phase.

---

## 7. Known risks and open items

1. **Wordmark width.** `02` says the wordmark size is `clamp(4.5rem, 21vw, 22rem)`. A single line of DAX SONI in heavy Bodoni Moda capitals may be wider than the screen at that size. P04 checks this and fits the wordmark to the width. The final size will be reported so `02` can be updated.
2. **Hue drift can look muddy** halfway between worlds (noted in `02`). P03 builds it by tweening the hue; if it looks bad, we switch to a crossfade.
3. **Click-to-play video cards (proposed FR-22) are not approved yet.** P06 builds muted looping previews and the "Play" cursor label only. Say "add FR-22" if you want click-to-play inside the card, and I will add it to `01` and P06.
4. **Hosting is static.** Anything that needs a server (form) is a separate Cloudflare function (P09).
5. **Resend** only delivers to your own email until a domain is verified. That is fine for the contact form.
6. **`06-QA-LAUNCH.md`** (full checklist for P11) is written after this file.
7. **Version numbers.** Install the current stable versions and record them. Do not copy versions from the plan files.
