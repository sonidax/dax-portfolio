# P09: About, Contact (working form), Privacy, 404

**Read first:** `RULES.md`, `docs/03-SITEMAP-COPY.md` (sections 5, 6, 7), `docs/04-ARCHITECTURE.md` (sections 10, 11), `docs/01-REQUIREMENTS.md` (FR-10, FR-11, FR-16).
**Depends on:** P08 done.
**Needs from Dax before testing the form:** Resend API key, Turnstile site key and secret key. **Never paste them in the chat. Put them only in `.env.local` and `.dev.vars`.**

## Goal
Finish the About page, build the contact form and its Cloudflare function, add the Privacy page, and polish the 404.

## Do
1. Put the text from `03` sections 5, 6, 7 into `content/copy/about.ts`, `content/copy/contact.ts`.
2. **About page (`/about/`)**: all text and the services and credentials blocks from `03` section 5, including the personal line (volleyball, swimming, and riding). Headshot placeholder until Dax sends photos. Button "Start a project". `data-world="web"`.
3. **Validation:** install exact `zod`. `lib/validation.ts` holds one schema used by both the browser and the function: name (required, max 100), email (valid, max 200), project type (one of: Website or web app, AI ads and content, Digital business card, Instagram management, Something else), message (required, 10 to 2000 characters). **No budget field.**
4. **Contact page (`/contact/`)**:
   - Title "Start a project", intro, form, and the side column (email copy, WhatsApp, Instagram, LinkedIn, the Ahmedabad line) from `03`.
   - **ContactForm** (client): labels above fields, `--surface` fill, `--line-strong` border, 10 px radius, visible focus. Field errors use the exact messages from `03`. Submit button "Send message", disabled while sending.
   - Spam protection: a hidden honeypot field named `website` (off-screen, `tabIndex={-1}`, `aria-hidden`, `autoComplete="off"`), a hidden timestamp field, and **Cloudflare Turnstile**. Load the Turnstile script only on this page with `next/script`. Read the public site key from `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
   - States: sending, success ("Message sent. Dax will reply by email."), network error (message from `03` with the email address). Results announced with `aria-live`.
5. **`functions/api/contact.ts`** (Cloudflare Pages Function, `onRequestPost`):
   1. Reject if the `Origin` header is not the same origin as the request URL.
   2. Parse JSON and re-validate with the same Zod schema (import it from `lib/validation.ts`).
   3. If the honeypot is filled **or** the form was sent in under 3 seconds: return success quietly and **do not send**.
   4. Verify the Turnstile token with a POST to `https://challenges.cloudflare.com/turnstile/v0/siteverify` using `TURNSTILE_SECRET_KEY` (send the visitor IP from `CF-Connecting-IP`). Reject on failure.
   5. Send a **plain-text** email with `fetch` to `https://api.resend.com/emails` using `RESEND_API_KEY`: `from` = `CONTACT_FROM_EMAIL` (default `onboarding@resend.dev`), `to` = `CONTACT_TO_EMAIL`, `reply_to` = the visitor's email. Subject: `New project enquiry: <project type>` (never put visitor free text in the subject).
   6. Return `{ ok: true }` or `{ ok: false, error: "validation" | "spam" | "send" }` with correct status codes. Never return secrets or internal error text.
6. Local test setup: install `wrangler` and `@cloudflare/workers-types` as dev dependencies. Add `functions/tsconfig.json` for the function and exclude `functions` from the root `tsconfig.json`. Add `npm run preview:functions` = build, then `wrangler pages dev out`. Create `.env.example` and `.dev.vars.example` with **empty** values and a note. (Cloudflare publishes Turnstile test keys for local use; use those locally.)
7. **Privacy page (`/privacy/`)** with the text from `03` section 7.
8. **404** (`not-found.tsx`): the text and button from `03`. Make it look finished (display font title, Emerald world).

## Files you may create or edit
`app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy/page.tsx`, `app/not-found.tsx`, `components/forms/*`, `lib/validation.ts`, `functions/*`, `content/copy/about.ts`, `content/copy/contact.ts`, `tsconfig.json` (exclude only), `package.json`, `.env.example`, `.dev.vars.example`, `.gitignore` (confirm `.dev.vars` is ignored).

## Do NOT
- Add a budget field, file upload, or any extra field.
- Send HTML email.
- Store messages anywhere (no database, no logging of message text).
- Commit keys.

## Done check
- [ ] With `npm run preview:functions` and test keys: a valid submission shows success and an email arrives in the inbox (reply-to is the visitor).
- [ ] Empty or invalid fields show the exact messages from `03`.
- [ ] Filling the honeypot (with dev tools) shows success but no email arrives.
- [ ] A request from another origin is rejected.
- [ ] `git status` shows no key files. `git grep -i "re_"` finds no API key.
- [ ] About, Privacy, and 404 match the copy. No sideways overflow at 390 px.
- [ ] Commit message: `P09: about, contact form and function, privacy, 404`.
