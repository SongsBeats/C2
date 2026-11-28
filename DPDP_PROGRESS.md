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

## 5. Second pass (28 Nov 2026): stricter re-check, icon, legal entity

### Decisions
| # | Decision | Why |
| --- | --- | --- |
| D25 | Launcher icon replaced: robot -> soft puffy five-point **star mascot** (`StarMascotIcon` in `src/components/chatbot-icons.js`): brand-blue gradient body, soft highlight, navy #0F1E4A eyes, small blush, smile, gold #F5B942 scarf. Idle bob/wobble, blink, glancing eyes in `chatbot.css`; all disabled under `prefers-reduced-motion`. Launcher button is now a light surface (white to #e8f4fa) so the blue star reads; it turns brand-blue with an X when open. CE logo avatars inside the chat are unchanged. Icon 40px in a 56px button (52px mobile). | Matches the user's reference style, recoloured to the site. **Note:** the sub-agent could not open the reference image (private file) and built from the written description; parent should compare against the reference |
| D26 | Legal entity filled in one place, `LEGAL_ENTITY` in `src/lib/privacy-config.js`: COREVOLVIX PRIVATE LIMITED, CIN U62020TS2025PTC204933, ROC Hyderabad, inc. 9 Oct 2025, H No:177, Devender Nagar, Bachupalli (V), Kukatpally, Pragatinagar, Hyderabad, Telangana, India, 500090. Used in Privacy Notice, Terms (+ jurisdiction Hyderabad, Telangana), grievance card, footer, breach runbook templates. Contact stays info@corevolvix.com (no email on MCA record). Grievance Officer name is still a placeholder. | Confirmed by the owner. The earlier-pasted COREVO PRIVATE LIMITED (Delhi) details were **not** used anywhere |
| D27 | **Verify MCA master data:** aggregator sites list NIC description "AIR TRANSPORT" for code 62. NIC 62 is computer programming, consultancy and related activities, so this is almost certainly an aggregator mislabel. The owner should check the official MCA master data / incorporation documents | Entity details are published on the site |
| D28 | `NOTICE_VERSION` bumped to `2026-11-28.2` | Notice and consent texts changed materially, so earlier consents are invalid and everyone is asked again |
| D29 | New `ConsentNotice` block shown with every consent request (chat, contact form, data-rights form): itemised data, purpose, recipients, retention, how to withdraw, rights/Board complaint, contact | Rule 3 / s.5: notice must accompany the consent request, itemised, plain language |
| D30 | **Age gate:** separate required "I am 18 or older" checkbox on chat and contact form; chat API refuses unless `consent.adult === true`. No verifiable-parental-consent flow, because the services are business-to-business and not for children. Privacy Notice says so, says no tracking/targeted advertising of children, and gives guardians a route via the data-rights form | s.9. Self-declaration is not verification; flagged for counsel (see checklist) |
| D31 | New **Consent centre** on `/privacy#consent-centre`: shows each purpose and gives one-click withdrawal; the data-rights form handles withdrawal of consents given by email | s.6(4): withdrawal as easy as giving consent |
| D32 | Added Privacy Notice sections: consequences of withdrawal, Purpose limitation, Consent Managers | s.6(4)-(6), s.5, Rule 4 |
| D33 | Data-rights form keeps a required consent checkbox | Used only to process the request. **[LEGAL REVIEW]** counsel may prefer relying on s.7 (legitimate use / compliance) so exercising a right is never conditional on consent |
| D34 | Runbook: added Rule 6 log-retention (one year), processor breach-notification, how to deliver user notices | Rule 6, Rule 7 |

### Gaps found in the re-check and fixed
1. Consent requests lacked an itemised, standalone notice at the point of consent -> `ConsentNotice` (D29).
2. No age/children handling -> age gate + notice text (D30).
3. Withdrawal only possible for banner purposes and chat -> consent centre + data-rights route (D31).
4. No statement of effects of withdrawal or purpose limitation -> added (D32).
5. Consent Manager not mentioned -> added.
6. Legal entity/address were placeholders -> filled (D26).
7. Notice version unchanged despite new wording -> bumped (D28).
8. Breach runbook missing Rule 6 log retention and the processor-notification duty -> added.

### DPDP compliance checklist (Act 2023 / Rules 2025)
Status: Done = implemented in code/docs; Partial = implemented but needs process, storage or counsel; Open = not done.

| Requirement | Section / Rule | Status | Where implemented |
| --- | --- | --- | --- |
| Lawful processing only on consent or listed legitimate use | s.4, s.7 | Partial | Consent for chat, enquiry, updates, analytics/marketing; basis per purpose in `/privacy` table; counsel to confirm s.7 uses |
| Notice before/at consent: itemised data and purpose | s.5(1), r.3 | Done | `ConsentNotice` in `consent-notice.js`; `/privacy` table; forms and chat |
| Notice in clear, plain language, standalone | s.5, s.6(2), r.3 | Done | `/privacy`; short notice beside every consent box |
| Notice: how to withdraw consent, exercise rights, complain to Board | s.5(1)(ii)-(iii), r.3 | Done | `ConsentNotice`, `/privacy#consent`, `#rights`, `#board`, `/data-rights` |
| Notice available in English / Eighth Schedule languages | s.5(3), s.6(3) | Partial | English now; translation on request stated; translations are open item O11 |
| Consent free, specific, informed, unconditional, unambiguous, affirmative action | s.6(1) | Done | Unticked checkboxes; per-purpose; `consent-banner.js`, `chatbot.js`, `contact-form.js`, `data-rights-form.js` |
| No bundled consent; optional consent not a condition of service | s.6(1), s.6(2) | Done | Separate enquiry/updates/age boxes; analytics/marketing off by default; Privacy Notice states this |
| Consent request gives contact of DPO / person answering | s.6(3), r.3 | Done | Grievance Officer email in `ConsentNotice`; footer; `/privacy#grievance` |
| Withdrawal as easy as giving; effects explained | s.6(4)-(6) | Done | Footer "Privacy settings", chat "Withdraw", consent centre, `/data-rights`; `/privacy#consent` effects text |
| Consent records / ability to prove consent | s.6(10) | Partial | Local + `/api/consent` log; **durable store missing** (O1) |
| Consent Managers | s.6(7)-(9), r.4 | Partial | `/privacy#consent-managers`; no integration (none registered/required yet) |
| Purpose limitation, minimisation | s.5, s.8(7) | Done | `/privacy#purpose`; minimal form fields; no chat transcripts stored |
| Retention and erasure when purpose served | s.8(7), s.12 | Partial | Retention table in `/privacy`; **no automated erasure**, manual SOP needed (O10) |
| Accuracy, completeness | s.8(3) | Partial | Correction right and form; user-supplied data |
| Reasonable security safeguards | s.8(5), r.6 | Partial | HTTPS/HSTS, CSP + headers, same-origin CORS, rate limits, key in header, PII-free logs. Open: MFA, durable limiter, log retention 1 year, DPAs (O6, O13) |
| Breach: intimate Board without delay + 72h detailed report; notify users | s.8(6), r.7 | Done (docs) | `BREACH_RUNBOOK.md`; owner must name roles and test |
| Processors engaged only under contract | s.8(2) | Open | Listed in `/privacy`; DPAs not yet signed/confirmed (O5) |
| Publish business contact of DPO / answering person | s.8(9), r.9 | Done | Footer + `/privacy#grievance` + `/terms`; officer name is a placeholder (O3) |
| Grievance redressal and response time | s.8(10), r.14(3) | Partial | `/data-rights` + email; 7/30-day targets (rule max 90 days); needs SOP |
| Right to access summary | s.11 | Done (form) | `/data-rights`; fulfilment manual |
| Correction / completion / updating / erasure | s.12 | Done (form) | `/data-rights` |
| Right of grievance redressal; Board complaint after exhausting it | s.13 | Done | `/privacy#board` (route/commencement to verify) |
| Right to nominate | s.14 | Done | `/data-rights` nominate option; `/privacy#rights` |
| Children: verifiable parental consent, no tracking/behavioural monitoring/targeted ads | s.9, r.10-11 | Partial | Age gate (18+), "not for children" position, no tracking exists. **Decision for counsel:** self-declaration is not verification; if minors could use the site, VPC is required |
| Cross-border transfer restrictions | s.16 | Partial | Disclosed (Gemini, Vercel); counsel to check against any government restriction list |
| Significant Data Fiduciary duties (DPO in India, DPIA, audit) | s.10 | N/A (verify) | Not expected at this scale; revisit if notified |
| Publish identity of fiduciary | s.5, r.3 | Done | Legal entity in `/privacy`, `/terms`, footer (D26) |
| Duties of Data Principal (no false grievance) | s.15 | Done | `/terms#data-protection` |

### Second-pass verification
- `npm run lint` clean; `npm run build` passes (12 routes); `npm run test:seo` 10/10.
- Browser checks: launcher (desktop + mobile), icon close-up, chat consent screen with notice + age gate, chat open after consent, consent centre, contact form consents, footer.

### Added open items
- **O13** Confirm entity details and the NIC activity text against MCA master data (D27).
- **O14** Decide on children: keep "adults only" self-declaration or add verifiable parental consent.
- **O15** Compare the star icon with the reference image and adjust details (the builder could not open the image).


### Icon and address follow-up (28 Nov 2026, later)

| # | Decision | Why |
| --- | --- | --- |
| D35 | Replaced the star launcher with a glossy white sphere mascot (`BotMascotIcon`): navy #0F1E4A visor (no black), brand-blue / cyan rim glow (no magenta), two glowing white oval eyes that blink and glance; reduced-motion fallback. The sphere is the 56px (52px mobile) button; CE avatars inside the chat are unchanged. | Matches the user's reference image, recoloured to the Corevolvix palette |
| D36 | Registered address updated in `LEGAL_ENTITY.registeredAddress` (and grievance postal address, runbook template, progress log) to: H No:177, Devender Nagar, Bachupalli (V), Kukatpally, Pragatinagar, Hyderabad, Telangana, India, 500090 | Owner-supplied registered address; "Hyd" abbreviation dropped as redundant with Hyderabad |


### Finalisation without a lawyer (28 Nov 2026)

| # | Decision | Why |
| --- | --- | --- |
| D37 | Grievance Officer published as a role, not a person: "Grievance Officer, COREVOLVIX PRIVATE LIMITED", email info@corevolvix.com, postal = registered address. Response: acknowledge within 48 hours, resolve within 7 days (and in any case within the period permitted by law). | Owner is an employee who built the site; directors should ensure the inbox is monitored. No personal name published. |
| D38 | Retention defaults published: chat transcripts not stored by us, our chat request logs ≤ 30 days; enquiries 1 year after last contact; data-rights records 3 years; consent records while active + 3 years (or as the Rules require); hosting/security logs per Vercel, max 1 year. | Owner approved going live without a lawyer; periods chosen as conservative defaults |
| D39 | Privacy Notice describes a paid / billing-enabled Gemini API plan; code comments in `privacy-config.js` and `api/chat.js` warn that the free tier may let Google use content to improve products and the notice must be updated first. | Keep the public wording accurate and neutral |
| D40 | All visible [LEGAL REVIEW] badges and "draft pending legal review" lines removed from the website. `LegalReview` component deleted. Notice version bumped to `2026-11-28.3`. | Owner approved going live; a lawyer can still review later (list below) |

**For a lawyer to review later** (no longer shown on the site):

1. Full Privacy Notice and Terms wording.
2. Lawful basis per purpose (consent vs s.7 legitimate use), especially the consent checkbox on the data-rights form.
3. Retention periods against the DPDP Rules (including any pre-erasure notice).
4. Gemini paid-tier data-use statement and Google's then-current API terms.
5. Processor contracts / DPAs (Vercel, Google, Zoho) and Zoho data-centre region.
6. Cross-border transfers (s.16) and any government restriction list.
7. Children: whether an 18+ self-declaration is enough, or verifiable parental consent is needed.
8. Consent Manager integration once registered managers are in use.
9. Board complaint route and commencement of s.13 / s.27.
10. s.5(3) language-availability approach.
11. `BREACH_RUNBOOK.md` roles, templates and timelines.
12. Entity details against the official MCA master data (including the NIC "AIR TRANSPORT" aggregator mislabel).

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

Visible [LEGAL REVIEW] badges have been removed from the site (D40). The list of items still worth a later legal review is under D40 above.

Previously flagged items, status as of this finalisation:
1. Entire Privacy Notice and Terms wording — published; lawyer review deferred.
2. Legal entity details (COREVOLVIX PRIVATE LIMITED, CIN U62020TS2025PTC204933, Hyderabad, Pragatinagar address) and jurisdiction (Hyderabad, Telangana) — published; verify against MCA records when a lawyer is available.
3. Grievance Officer is role-based (no personal name); response: 48 hours / 7 days.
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
- **O3** Role-based Grievance Officer is published. Directors should name the person who monitors info@corevolvix.com and, when ready, can add that name in `GRIEVANCE_OFFICER`.
- **O4 Updates list**: no mailing tool exists; if one is added, honour the `updates` consent and include unsubscribe.
- **O5 Processor DPAs** and confirm Gemini paid tier.
- **O6 Durable rate limiting** (Vercel Firewall rule or KV) and Gemini budget alerts.
- **O7 Captcha** (optional; Turnstile behind consent with server verification).
- **O8 Upgrade Next.js** to 16.4.6+.
- **O9 HSTS preload** decision; verify custom-domain HTTPS on corevolvix.com.
- **O10 Internal processes**: rights-request SOP (verify identity, respond in time), erasure procedure for Zoho mailbox, annual breach-runbook drill, record of processing.
- **O11 Translations** of notice into scheduled languages on request (s.5(3)).
- **O12 Deploy**: review on a Vercel preview, then merge to `main` yourself — nothing has been pushed.
