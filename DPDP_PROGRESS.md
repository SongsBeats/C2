# DPDP Act (India) compliance — progress log

Branch: `compliance/dpdp` (from `main` @ 4ad0d42). **Local only — not pushed, no PR.**
Scope: Corevolvix website (Next.js 16 static export, `trailingSlash: true`, Vercel functions in `/api`).
Started: 28 Nov 2026 (IST). Law referenced: Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 (notified Nov 2025, obligations commencing in phases; most Data Fiduciary duties expected from 13 May 2027 — **verify**).

> This is an engineering implementation, not legal advice. Everything marked **[LEGAL REVIEW]** needs sign-off from Indian privacy counsel.

---

## 1. Inventory (baseline at 4ad0d42)

### 1a. Personal data collection points

| # | Point | File | Data | Where it goes | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Contact form | `src/components/contact-form.js` | Name, work email, company (required), role, interest, message | **Not sent to our server.** Builds a `mailto:info@corevolvix.com` draft in the user's email app → Zoho Mail inbox | No consent captured before this branch |
| 2 | AI chatbot | `src/components/chatbot.js` → `api/chat.js` | Free-text messages (last 10, ≤500 chars each) | Vercel function → **Google Gemini API** (`gemini-3.8-flash`, outside India) | No consent/notice before; no transcript storage by us |
| 3 | `mailto:` links | header, footer, contact page, chatbot | Whatever user emails | Zoho Mail | User-initiated |
| 4 | Hosting logs | Vercel | IP, UA, path, time | Vercel (US/global) | Automatic |
| — | Newsletter | — | — | — | **None exists** |
| 5 (new) | Data-rights form | `src/components/data-rights-form.js` → `api/data-rights.js` | Name, email, request type, relation, optional details | Optional webhook (env) or mailto fallback | Added on this branch |
| 6 (new) | Consent records | `src/lib/consent.js` → `api/consent.js` | Random consent ID, purpose, status, notice version, timestamp | localStorage + Vercel function log | Pseudonymous; added on this branch |

### 1b. Trackers / analytics / cookies / CDNs

| Item | Present? | Finding |
| --- | --- | --- |
| Google Analytics / GTM | No | none in source |
| Vercel Analytics / Speed Insights | No | not in package.json |
| Ad / social pixels | No | none |
| Cookies | No | site sets none; this branch uses localStorage for consent only |
| Google Fonts | Self-hosted | `next/font/google` (Inter) is downloaded at build time and served from our domain — no runtime request to Google |
| External CDNs / scripts | No | lucide-react, animejs are bundled |
| Images | Local | all from `/public` |

**Decision:** there are currently **no non-essential trackers**. The banner + `ConsentGate` are built so any future tracker is blocked until opt-in. Banner still shows (analytics + marketing toggles, both off) so the mechanism is visible and auditable.

### 1c. Third parties / processors

| Party | Role | Data | Location | Status |
| --- | --- | --- | --- | --- |
| Vercel Inc. | Hosting, functions, logs | All requests, function logs | USA/global | DPA needed **[LEGAL REVIEW]** |
| Google LLC — Gemini API | AI replies | Chat messages | USA/global | Confirm paid vs free tier (free tier may use data to improve products / human review) **[LEGAL REVIEW]** |
| Zoho Corp. — Zoho Mail | Mailbox for info@ | Enquiries, rights requests | Confirm DC region | DPA **[LEGAL REVIEW]** |
| Form backend | — | — | — | None (mailto) |
| Captcha | — | — | — | None |
| GitHub | Source code | No personal data (verified: no secrets/PII in history) | USA | — |

---

## 2. Decision log

| # | Decision | Why |
| --- | --- | --- |
| D1 | Work on box clone `/workspace/c2-dpdp`; push URL set to an invalid value locally to prevent accidental push | User rule: don't push |
| D2 | Single source of truth `src/lib/privacy-config.js` (notice version `2026-11-28`, purposes, grievance contact placeholder, Board URL) | Bumping `NOTICE_VERSION` forces re-consent everywhere (client + server) |
| D3 | Consent purposes kept separate: `analytics`, `marketing` (banner), `chatbot`, `enquiry`, `updates`, `dataRights` | DPDP s.6: consent must be specific per purpose; no bundling |
| D4 | All checkboxes unticked by default; required ones use native `required` | Consent must be a clear affirmative action |
| D5 | Consent records stored as append-only list in localStorage (`cvx-consent-records`, max 200) + current state (`cvx-consent-state`) + pseudonymous ID (`cvx-consent-id`); each record beaconed to `/api/consent/` | Evidence of consent (s.6(10)) without collecting identity |
| D6 | `/api/consent` logs one JSON line per record (no IP, no name/email) | Data minimisation; Vercel logs are **not durable** → open item O1 |
| D7 | Banner: "Reject optional" and "Accept all" have identical styling; "Manage choices" gives per-purpose toggles; reopen via footer "Privacy settings" | Withdrawal as easy as giving consent (s.6(4)); no dark patterns |
| D8 | Used `useSyncExternalStore` for consent state so nothing renders pre-hydration and lint stays clean | Static export: server can't know consent |
| D9 | Chatbot: consent box shown in the welcome panel; input + send disabled until consent; "Withdraw chat consent" in header clears the conversation | Nothing reaches Gemini without consent |
| D10 | `/api/chat` refuses (403, `consentRequired`) unless body has `consent {purpose:"chatbot", granted:true, noticeVersion: current}` | Server-side enforcement; note it is an assertion by the client, not proof — real proof is the consent record |
| D11 | Contact form keeps mailto delivery; adds required "respond to enquiry" + optional "service updates" consents and writes consent lines into the email body | No backend exists; avoids adding a new processor |
| D12 | Data-rights form posts to `/api/data-rights/`; forwards to `DATA_RIGHTS_WEBHOOK_URL` if set, else returns `delivered:false` and the browser opens a pre-filled email with a reference ID. UI never claims "sent" unless the server delivered it | Works today with zero new infrastructure; honest status |
| D13 | Data-rights form fields: request type, relation (self/nominee/guardian), name, email, optional details. No phone, no ID upload | Minimal identity data; verification done by email follow-up |
| D14 | Created `/terms` (didn't exist) with a data-protection clause | Task 7 |
| D15 | Grievance contact component reused on `/privacy`, `/terms`, `/data-rights`; footer shows Grievance Officer + email | Task 5; s.8(10) & Rule 9 publish contact |
| D16 | Board link uses `https://dpbi.gov.in` (official site live Nov 2026); complaint route marked for review since s.13/s.27 commencement may be later | Avoid pointing users to a non-functional channel |
| D17 | CORS: replaced `*` with allowlist (corevolvix.com, www, corevolvix.vercel.app, current Vercel preview URLs, `ALLOWED_ORIGINS`, localhost in non-prod); POSTs without an allowed `Origin` → 403 | Stops third-party sites using our Gemini quota |
| D18 | Gemini key moved from URL query (`?key=`) to `x-goog-api-key` header; Gemini error bodies no longer logged | Keys/PII out of logs |
| D19 | Security headers added in `vercel.json` (HSTS 2y + subdomains, CSP, XFO DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP); `/api/*` no-store + noindex | Small, safe fix. CSP keeps `'unsafe-inline'` for scripts because Next static export inlines bootstrap scripts |
| D20 | Did **not** add HSTS `preload` | Preload is hard to undo; owner should decide |
| D21 | Did **not** add a captcha | Would add a third-party processor + tracker needing consent; honeypot + rate limit used instead; listed as open item |
| D22 | Did **not** upgrade Next.js (16.4.2 → 16.4.6 fixes advisories) | Out of scope; flagged (S9) |
| D23 | Fixed one pre-existing lint error (unescaped apostrophe in chatbot) | `npm run lint` now clean |
| D24 | Git author on these commits is "Grok Bot <grokbot@noreply.local>" (no global identity on box) | Amend author on PC if wanted |

---

## 3. Security gaps

| # | Gap | Status |
| --- | --- | --- |
| S1 | Captcha: none on any form or chat | **Open.** Mitigated with honeypot (data-rights), origin check + rate limits. If added, prefer Cloudflare Turnstile behind consent and **verify server-side** (no fail-open) |
| S2 | Fail-open validation: chat accepted any `messages` shape; no consent check | **Fixed** (strict role/content validation, consent required, 503 if key missing = fail closed) |
| S3 | Encryption at rest: we store no personal data server-side; no custom encryption exists to fail open | N/A today. Any durable store (O1/O2) must be encrypted at rest and access-controlled |
| S4 | HTTPS/HSTS: Vercel forces HTTPS, but no HSTS header | **Fixed** (HSTS). Confirm `corevolvix.com` DNS → Vercel with valid cert and HTTP→HTTPS redirect |
| S5 | Security headers missing | **Fixed** (see D19) |
| S6 | Secrets in code | **Clean**: `GEMINI_API_KEY` only via `process.env`; `.env*` git-ignored; full git history grepped for `AIza…` → none |
| S7 | Open CORS (`Access-Control-Allow-Origin: *`) on `/api/chat` | **Fixed** (D17) |
| S8 | Rate limiting in-memory, per instance, reset on cold start; old code trusted full `x-forwarded-for` string | **Partly fixed** (first-hop IP, bounded map, shared limiter). **Open:** durable limiter (Vercel KV/Upstash or Vercel Firewall rate-limit rule) |
| S9 | Next.js 16.4.2 has published advisories (fixed in 16.4.6); build prints a security nudge | **Open:** run `npm i next@16.4.6 eslint-config-next@16.4.6` and test (low impact for static export) |
| S10 | Logging of personal data: Gemini error body + raw error objects logged | **Fixed**: status/error name only; consent & data-rights logs are PII-free |
| S11 | Gemini API key in request URL (visible in proxy logs) | **Fixed** (header) |
| S12 | `/api/chat` budget abuse | Open: set Google AI Studio quota/budget alerts |
| S13 | Account security (Vercel, GitHub, Zoho, Google) | Open: enforce MFA, least privilege |

---

## 4. Verification

- `npm install && npm run build` → **pass** (12 static routes incl. `/privacy`, `/terms`, `/data-rights`). Next prints a security-upgrade reminder on some runs and stops once; re-running continues (see S9).
- `npm run lint` → clean. `npm run test:seo` → 10/10 pass (new pages in sitemap with canonicals).
- API handlers exercised locally with mocks: foreign origin → 403; missing/old consent → 403; valid consent → Gemini called with header key; consent record valid → 204 / invalid → 400; data-rights invalid → 400, honeypot → 400, valid without webhook → 202 `delivered:false`.
- Headless Chrome screenshots (desktop + mobile): banner, manage panel, chat consent gate, contact consents, privacy, data-rights, terms, footer. No pure black used (palette: #1F41AB, #0280C6, #737886, #0F1E4A, gold #F5B942 for review badges).

---

## What was built

- **Consent framework**: per-purpose, unticked opt-ins; local consent records + `/api/consent` log; notice versioning that forces re-consent.
- **Consent banner**: equal-weight Accept/Reject, granular choices, footer "Privacy settings" to change/withdraw; `ConsentGate` component for any future tracker (nothing non-essential loads today).
- **Chatbot gating**: client consent box + server-side 403 without a consent flag; withdraw link.
- **Contact form**: required enquiry consent + optional updates consent.
- **Pages**: `/privacy` (full notice with processors, cross-border, retention, rights, grievance, Board), `/terms` (new, with data-protection clause), `/data-rights` (request form).
- **Endpoints**: `/api/consent`, `/api/data-rights` (optional webhook, honeypot, rate limit, mailto fallback); hardened `/api/chat`.
- **Footer**: Privacy & legal column + Grievance Officer contact.
- **Security**: same-origin CORS, security headers/HSTS/CSP, key in header, PII-free logging.
- **Docs**: `BREACH_RUNBOOK.md` (roles, timelines, Board + user templates), this log, `.env.example` entries.

## Needs lawyer review

All on-page items carry a visible **[LEGAL REVIEW]** badge (`src/components/legal-review.js`; grep `LegalReview`).

1. Entire Privacy Notice and Terms wording.
2. Legal entity name, registration, registered address, jurisdiction city (placeholders).
3. Grievance Officer name and response timelines (placeholder: 7 days acknowledge / 30 days resolve).
4. Lawful basis per purpose — consent vs "legitimate use" s.7(a) for voluntarily sent enquiries.
5. Retention periods (enquiries 24 months, rights requests 3 years, consent records ≥1 year after end, logs ≥1 year per Rules).
6. Gemini tier and Google's retention/training terms; cross-border transfer statement (s.16).
7. Processor list and DPAs (Vercel, Google, Zoho), Zoho data-centre region.
8. Children (s.9) approach — site states not directed at under-18s.
9. Board URL/complaint route and commencement dates; s.5(3) language availability.
10. `BREACH_RUNBOOK.md` timelines, roles and templates.

## Open items

- **O1 Durable consent store**: Vercel function logs expire quickly. Add Vercel Postgres/Neon or Upstash KV (encrypted, access-controlled) and write records from `api/consent.js`; keep ≥ the reviewed retention period.
- **O2 Data-rights delivery**: set `DATA_RIGHTS_WEBHOOK_URL` (+ token) in Vercel env to a ticketing/mail automation; until then it falls back to the user's email app.
- **O3 Appoint Grievance Officer**, fill placeholders in `src/lib/privacy-config.js` and `grievance-contact.js`; publish legal entity details.
- **O4 Updates list**: no mailing tool exists; if one is added, honour the `updates` consent and include unsubscribe.
- **O5 Processor DPAs** and confirm Gemini paid tier.
- **O6 Durable rate limiting** (Vercel Firewall rule or KV) and Gemini budget alerts.
- **O7 Captcha** (optional; Turnstile behind consent with server verification).
- **O8 Upgrade Next.js** to 16.4.6+.
- **O9 HSTS preload** decision; verify custom-domain HTTPS on corevolvix.com.
- **O10 Internal processes**: rights-request SOP (verify identity, respond in time), erasure procedure for Zoho mailbox, annual breach-runbook drill, record of processing.
- **O11 Translations** of notice into scheduled languages on request (s.5(3)).
- **O12 Deploy**: review on a Vercel preview, then merge to `main` yourself — nothing has been pushed.
