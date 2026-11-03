# 00 — Project Brief: Dax Soni Portfolio (Vertex360)

**Status:** v2. Dax's answers applied (see section 10). Approved with these changes.
**Source:** LinkedIn profile screenshots (headline, About, Experience, Education, Licenses, Projects, Activity) + references `laures.design` and `auge-xp.com`.

---

## 1. One-liner

A scroll-driven, award-style **personal portfolio of Dax Soni** where visitors *watch* what he does (AI ads, websites, 3D digital business cards, finance and trading systems) instead of reading about it. Vertex360 is his agency, shown as part of the story, not the brand of the whole site.

## 2. Who this is for

**Owner:** Dax Soni, Founder of **Vertex360**, a digital studio in Greater Ahmedabad, India.

| Item | Value |
|---|---|
| Headline | Founder @ Vertex360 \| Websites • AI Ad Creatives • Digital Business Cards \| Helping Businesses Build a Premium Online Presence |
| Site brand | **Dax Soni** (personal portfolio). Vertex360 is the agency inside it |
| Vertex360 line | **Build a digital presence that looks like it was built on purpose.** Used in the Vertex360 parts; the personal hero line is written in `03` |
| Role on site | Founder (Vertex360) / Web Developer / AI Content Creator / Finance & Trading Systems |
| Studio since | Apr 2026 (Vertex360, self-employed, hybrid) |
| Credential | Oracle Cloud Infrastructure 2025 Certified DevOps Professional (Sep 2025 – Sep 2027) |
| Also | Intro to Graphic Design & UI/UX (Simplilearn, Apr 2025) |
| Education | BCA, Indus University Ahmedabad (Jul 2024 – present) |
| Public contact | daxsoni516@gmail.com |

**Positioning rule:** founder-first. Education is a small line in About only, never in the hero.

## 3. Goals (in priority order)

1. Win **freelance and international clients** (primary CTA: *Start a project*).
2. Impress **recruiters and collaborators** who land from LinkedIn.
3. Show **proof, not claims**: real ads, real sites, a live 3D card.
4. Feel **award-level**: smooth, memorable, fast.

## 4. Audience

Startups, small businesses, creators, healthcare professionals, real estate consultants, retailers, across India and internationally. Secondary: recruiters.

## 5. The three pillars (the scroll story)

| # | Pillar | What visitors should see | Proof to show |
|---|---|---|---|
| 01 | **AI Ads & Content** | AI commercial ads, UGC-style videos, product showcases, social creatives, short-form | "The Royal Collection" jewellery ad set, on-camera AI presentation video, more TBD |
| 02 | **Web Design & Development** | Business sites, portfolios, dashboards, SaaS. React, TypeScript, PHP/MySQL, Vercel | Client websites, DM Finance (confirm), more TBD |
| 03 | **Digital Business Cards** (+ Instagram growth) | Hosted, mobile-first identity page. **Live interactive 3D card demo** | 2–3 card demos TBD |

**Finance & Trading Lab (included):** the financial and trading systems, e.g. the TradingView + MCP integrated trading system (chart analysis and trendlines from simple commands), the algorithmic trading system, Pine Script indicators. Exact items come from Dax.

## 6. What we borrow from the references

**laures.design**
- Numbered nav and sections (01 Home, 02 About...) and numbered project list (01 / 06) with tags
- One-line confident headline + short supporting sentence
- Live local-time clock in the hero (we use India time)
- Case study pages per project
- Motion and contrast toggle, `prefers-reduced-motion` respected
- Copy-to-clipboard email, short multi-step contact form

**auge-xp.com**
- Full-bleed project covers looping with type labels (Website / Installation)
- Giant wordmark, very short nav (Works, About, Let's talk)
- Repeating marquee text

> Note: only the static layer of auge-xp.com was readable. Its exact motion and WebGL feel is **not verified**. Confirm which animations Dax likes in `02-DESIGN-SYSTEM.md`.

## 7. Voice

Confident, plain, premium. Short sentences. No buzzwords. Write like the LinkedIn About: direct, outcome-focused ("credible, professional, and ready to grow").

## 8. Success criteria

- Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95
- LCP < 2.5 s on 4G; smooth scroll on a mid-range Android phone
- Contact form delivers to email end to end
- A stranger can say what Vertex360 does within 5 seconds of landing

## 9. Constraints

- **No authentication, no user accounts, no admin panel.**
- Basic security only (HTTPS, headers, form spam protection). Details in `01`.
- Free-tier hosting (Cloudflare Pages).
- **Two themes, dark and light, with a toggle.** Both use the same hue family. Example: green = deep/black-green in dark, light greens in light. Final hue(s) are chosen in `02`.
- Build in small steps; **change only what is requested** at each step.

## 10. Answers from Dax (applied)

| # | Question | Answer |
|---|---|---|
| 1 | Domain name | **Parked.** Dax will choose later |
| 2 | Client names/logos | Nothing to do now. Only Dax's name is shown. Project list comes from Dax later |
| 3 | Assets | **Has plenty:** AI videos, commercial ads, AI images/posts, website work, 3–4 digital card demos |
| 4 | Contact channels | **Email, WhatsApp, Instagram** |
| 5 | Brand | **Vertex360 only.** Luminex Studio is left out |
| 6 | Theme | **Dark + light with a toggle** (changed from "dark only"). Same hue family in both themes |

**Still to decide in `02`:** one accent hue for the whole site, or one hue per pillar/category?

---

**Next step:** after Dax approves `01` v2, write `02-DESIGN-SYSTEM.md`.
