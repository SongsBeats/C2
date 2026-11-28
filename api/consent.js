// Consent record log (DPDP Act s.6). Receives one consent decision per request
// from the browser and writes a structured, PII-free log line.
// NOTE: Vercel function logs are not durable storage. See DPDP_PROGRESS.md for
// the required durable store (e.g. Vercel Postgres/KV) and retention policy.
import { NOTICE_VERSION } from "../src/lib/privacy-config.js";
import { applyCors, clientIp, createRateLimiter, parseBody } from "./_lib/guard.js";

const PURPOSES = new Set(["analytics", "marketing", "chatbot", "enquiry", "updates", "dataRights"]);
const STATUSES = new Set(["granted", "denied", "withdrawn"]);
const SOURCES = new Set(["consent-banner", "chatbot", "contact-form", "data-rights-form", "privacy-page"]);
const allow = createRateLimiter(60, 60_000);

export default async function handler(req, res) {
  if (!applyCors(req, res)) return;
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!allow(clientIp(req))) return res.status(429).json({ error: "Too many requests." });

  const body = parseBody(req);
  const valid = body
    && typeof body.consentId === "string" && /^[A-Za-z0-9-]{8,64}$/.test(body.consentId)
    && PURPOSES.has(body.purpose)
    && STATUSES.has(body.status)
    && typeof body.noticeVersion === "string" && body.noticeVersion.length <= 20
    && SOURCES.has(body.source)
    && typeof body.timestamp === "string" && !Number.isNaN(Date.parse(body.timestamp));

  if (!valid) return res.status(400).json({ error: "Invalid consent record." });

  const record = {
    type: "consent_record",
    consentId: body.consentId,
    purpose: body.purpose,
    status: body.status,
    noticeVersion: body.noticeVersion,
    currentNoticeVersion: NOTICE_VERSION,
    clientTimestamp: body.timestamp,
    receivedAt: new Date().toISOString(),
    source: body.source,
  };
  // Pseudonymous only: no IP address, name, email or message content.
  console.log(JSON.stringify(record));
  return res.status(204).end();
}
