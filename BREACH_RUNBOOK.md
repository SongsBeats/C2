# Personal Data Breach Runbook — Corevolvix website (corevolvix.com)

> Internal runbook. Timelines follow the Digital Personal Data Protection Act, 2023 (s.8(6)) and DPDP Rules, 2025 (Rule 7) as understood on 28 Nov 2026. Have a lawyer confirm before relying on it in a live incident, and check the Board's current intimation form at https://dpbi.gov.in.

A **personal data breach** is any unauthorised processing, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises its confidentiality, integrity or availability (DPDP Act s.2(u)). There is **no materiality threshold**: every breach of personal data must be intimated.

## 1. What personal data could be affected

| System | Personal data | Owner of access |
| --- | --- | --- |
| info@corevolvix.com mailbox (Zoho Mail) | Enquiry emails, data-rights emails, grievances | Mailbox admin |
| Vercel project (C2) | Function logs (IP, user agent; consent records are pseudonymous), env vars (GEMINI_API_KEY, DATA_RIGHTS_WEBHOOK_*) | Vercel team owner |
| Google AI Studio / Gemini API | Chat messages in transit/abuse-monitoring retention | Google Cloud/AI Studio project owner |
| Data-rights webhook target (if configured) | Name, email, request details | Webhook owner |
| GitHub repo SongsBeats/C2 | Should contain **no** personal data or secrets | Repo admin |

## 2. Roles

| Role | Who | Responsibility |
| --- | --- | --- |
| Incident Lead | Nominated by management (a director or their delegate) | Owns the response, decides on escalation, keeps the timeline |
| Technical Lead | Nominated website / IT lead | Containment, evidence preservation, root cause |
| Grievance Officer / DPO contact | Grievance Officer, COREVOLVIX PRIVATE LIMITED (info@corevolvix.com) | Board and user communications, single contact point |
| Legal counsel | [Firm / person] | Reviews notices, advises on deadlines and extensions |
| Management sign-off | [Director] | Approves notices and public statements |

Keep an out-of-band contact list (phone numbers) in case email is compromised.

## 3. Timeline (clock starts when Corevolvix *becomes aware*)

| When | Action |
| --- | --- |
| T+0 | Record date/time of awareness, who reported it, what is known. Open an incident log (template §7). |
| T+0 to T+4 h | Contain (§4). Preserve evidence. Incident Lead + Grievance Officer informed. |
| **Without delay** (target within 24 h) | **Intimate the Data Protection Board of India** with the initial description (Template A). Do not wait for full facts. |
| **Without delay** | **Notify each affected Data Principal** (Template C) through their registered contact (usually the email they used with us). |
| **Within 72 hours** of awareness | **Submit the detailed report to the Board** (Template B). If more time is genuinely needed, request an extension **in writing** before 72 h expire. |
| T+72 h onward | Remediation, lessons learned, update this runbook, retain the incident record. |

## 4. Detection and containment checklist

Detection sources: Vercel alerts/logs, unusual Gemini API usage or billing, Zoho login alerts, GitHub secret-scanning alerts, reports to info@corevolvix.com, third-party processor notifications.

- [ ] Rotate exposed credentials immediately: `GEMINI_API_KEY` (Google AI Studio), `DATA_RIGHTS_WEBHOOK_TOKEN`, Zoho passwords/app passwords, Vercel and GitHub tokens. Update Vercel env vars and redeploy.
- [ ] Revoke suspicious sessions (Zoho, Vercel, GitHub, Google). Enforce MFA on all of them.
- [ ] If the site/API is being abused: pause the function (remove env var → chat returns 503 safely) or roll back the Vercel deployment.
- [ ] If secrets were committed to git: rotate first, then purge history and force-push only with owner approval.
- [ ] Preserve evidence: export relevant Vercel logs, Zoho audit logs, GitHub audit log before they expire. Do not delete anything.
- [ ] Ask processors (Vercel, Google, Zoho) for their incident details if the breach is on their side.
- [ ] Identify affected individuals and data categories; estimate the number.

## 5. Assessment questions

1. What data, whose, how many people, which systems?
2. When did it start/stop; when did we become aware?
3. Cause (attack, misconfiguration, human error, processor)?
4. Likely consequences for individuals (phishing, fraud, reputational harm)?
5. Is it contained? What else is needed?

## 6. Templates

### Template A — Initial intimation to the Data Protection Board (without delay)

> **To:** Data Protection Board of India — via the Board's online intimation form at https://dpbi.gov.in (confirm the current channel if the Board updates it)
> **Subject:** Intimation of personal data breach — Corevolvix / COREVOLVIX PRIVATE LIMITED (CIN U62020TS2025PTC204933)
>
> 1. **Data Fiduciary:** COREVOLVIX PRIVATE LIMITED (CIN U62020TS2025PTC204933), H No:177, Devender Nagar, Bachupalli (V), Kukatpally, Pragatinagar, Hyderabad, Telangana, India, 500090; contact: Grievance Officer, COREVOLVIX PRIVATE LIMITED, info@corevolvix.com.
> 2. **Description and nature of the breach:** [e.g. unauthorised access to the info@corevolvix.com mailbox].
> 3. **Date/time we became aware:** [DD Mon YYYY, HH:MM IST].
> 4. **Timing/duration of the breach:** [start – end, or "ongoing"].
> 5. **Location of the breach:** [system / provider / region].
> 6. **Extent:** [categories of personal data; approx. number of Data Principals].
> 7. **Likely impact:** [e.g. risk of phishing emails to enquirers].
> 8. **Immediate steps taken:** [containment so far].
>
> Further details will follow within 72 hours.

### Template B — Detailed report to the Board (within 72 hours)

> 1. Updated and detailed description (updates to Template A).
> 2. Broad facts: events, circumstances and reasons leading to the breach.
> 3. Measures implemented or proposed to mitigate risk.
> 4. Findings regarding the person(s) who caused the breach, if known.
> 5. Remedial measures to prevent recurrence.
> 6. Report on intimations given to affected Data Principals (date, method, number notified; copy of notice attached).
> 7. Contact for follow-up: Grievance Officer, COREVOLVIX PRIVATE LIMITED, info@corevolvix.com.

### Template C — Notice to affected users (without delay, plain language)

> **Subject:** Important: a security incident involving your information at Corevolvix
>
> Dear [Name],
>
> We are writing to tell you about a security incident that affected information you shared with Corevolvix.
>
> **What happened:** On [date] we discovered that [plain description]. It occurred between [dates].
> **What information was involved:** [e.g. your name, email address and the message you sent through our contact form].
> **What this may mean for you:** [e.g. you may receive phishing emails that appear to come from us].
> **What we have done:** [containment and fixes], and we have informed the Data Protection Board of India.
> **What you can do:** [e.g. be cautious of unexpected emails asking for passwords or payments; we will never ask for these; change any reused password].
> **Questions:** Contact the Grievance Officer, COREVOLVIX PRIVATE LIMITED, at info@corevolvix.com. Please keep this email for your records.
>
> We are sorry this happened.
> Grievance Officer, COREVOLVIX PRIVATE LIMITED (Corevolvix)
>
> *(Send through the contact registered with us, e.g. the email address you used, in a form the person can keep. Rule 7(1)/(4).)*

## 7. Incident log template

| Field | Entry |
| --- | --- |
| Incident ID | INC-YYYYMMDD-NN |
| Awareness date/time (IST) | |
| Reported by / how | |
| Systems & data affected | |
| No. of Data Principals | |
| Board initial intimation sent (date/time, reference) | |
| Board 72 h report sent (date/time, reference) / extension requested | |
| User notices sent (date, method, count) | |
| Containment actions (with timestamps) | |
| Root cause | |
| Remediation & owner | |
| Closed (date) | |

Retain incident records for at least 3 years, or longer if a lawyer later advises it.

## 7A. Additional rule references

- Rule 6 (reasonable security safeguards): encryption/obfuscation, access control, logging and monitoring, backups, and retention of relevant logs for **one year**. Keep Vercel/Zoho/GitHub audit logs for at least that long (export them; Vercel retention is short).
- Processor contracts must oblige processors to tell us promptly of any breach (Vercel, Google, Zoho DPAs).
- A breach affecting any one person must be intimated; there is no minimum count or harm threshold.

## 8. After the incident

- Post-incident review within 2 weeks; update this runbook and DPDP_PROGRESS.md.
- Test this runbook at least once a year (tabletop exercise).
