# P11: QA, clean-up, deploy

**Read first:** `RULES.md`, `docs/06-QA-LAUNCH.md` (full checklist; written after this file), `docs/00-BRIEF.md` section 8 (targets), `docs/04-ARCHITECTURE.md` (sections 2, 11).
**Depends on:** P01 to P10 done, and real content in place.

## Goal
Remove all temporary and placeholder things, prove the quality targets, and deploy to Cloudflare Pages.

## Part A: clean-up (AI tool does this)
1. Delete the temporary routes: `app/dev-tokens`, `app/dev-motion` (and `app/dev-og` if it still exists). Remove any unused files, `.gitkeep` leftovers in folders that now have files, and unused dependencies. **List what you remove before deleting and wait for a yes.**
2. Turn `check:content --strict` into a `prebuild` step so a build fails if any `TODO`, missing file, oversized video, or missing alt text remains.
3. Write a short `README.md`: how to install, run (`npm run dev`), test the form (`npm run preview:functions`), prepare media, build, and deploy.
4. Run and report: `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit` (list any high or critical items; do not auto-fix).

## Part B: quality checks (AI tool + Dax)
Work through `docs/06-QA-LAUNCH.md`. At minimum:
- [ ] Lighthouse mobile on Home, one chapter page, one case study: Performance 85+, Accessibility 95+, SEO 95+. LCP under 2.5 s on 4G.
- [ ] Keyboard only: the full site is usable; focus is always visible.
- [ ] Reduced motion: no preloader, no pinning, no smooth scroll, nothing essential lost.
- [ ] Dark and Light in all four worlds: text is readable everywhere.
- [ ] Network tab on every page: requests only to the site itself (plus Turnstile on `/contact/`). No Google Fonts requests, no remote 3D files.
- [ ] No console errors on any page.
- [ ] Real phone test (Android and, if possible, iPhone): scrolling, sideways rows, 3D card, form, menu.
- [ ] Contact form works on the live URL and the email arrives.

## Part C: deploy to Cloudflare Pages (Dax does this, step by step)
1. Push the project to your private GitHub repo `dax-portfolio`.
2. Cloudflare dashboard → Workers & Pages → Create → **Pages** → Connect to Git → pick the repo. (If Cloudflare is steering new projects to Workers static hosting, use that; the build output is the same.)
3. Build settings: framework preset **None**, build command `npm run build`, output directory `out`.
4. Environment variables (Production):
   - `NODE_VERSION` = `22`
   - `NEXT_PUBLIC_SITE_URL` = your final address (the `.pages.dev` address for now)
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = the public site key
   - **Secrets** (type "Secret"): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`
   - `CONTACT_TO_EMAIL` = your inbox, `CONTACT_FROM_EMAIL` = `onboarding@resend.dev` for now
5. Deploy. Open the `.pages.dev` address. Add that hostname to your Turnstile site. Test the form.
6. Turn on **Web Analytics** for the project in the dashboard (cookieless). If the browser blocks its script, add the Cloudflare analytics hosts to the security policy in `public/_headers` and redeploy.
7. **When the domain is chosen:** add it under the project's Custom domains. Update `NEXT_PUBLIC_SITE_URL`. Add the domain to Turnstile. Verify the domain in Resend (add the DNS records it shows), then set `CONTACT_FROM_EMAIL` to an address on your domain. Redeploy.
8. Submit the sitemap in Google Search Console. Check the share preview by pasting the link in WhatsApp or LinkedIn.

## Do NOT
- Delete anything without listing it first and getting a yes.
- Add features, change copy, or change design in this phase. Only fix what fails a check, and report each fix.

## Done check
- [ ] Every item in Part B passes on the live URL.
- [ ] The site is live and the form delivers email.
- [ ] Commit message: `P11: clean-up, QA fixes, deploy`.
