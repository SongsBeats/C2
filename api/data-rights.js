// Data-rights requests (DPDP Act ss.11-14): access, correction, erasure,
// withdrawal of consent, nomination and grievances.
// Delivery: if DATA_RIGHTS_WEBHOOK_URL is configured (Vercel env, never git),
// the request is forwarded there. Otherwise the endpoint returns
// delivered:false and the browser opens a pre-filled email to the grievance
// contact. It never claims delivery that did not happen.
import { GRIEVANCE_OFFICER, NOTICE_VERSION } from "../src/lib/privacy-config.js";
import { applyCors, clientIp, createRateLimiter, parseBody } from "./_lib/guard.js";

const TYPES = new Set(["access", "correction", "erasure", "withdraw", "nominate", "grievance"]);
const RELATIONS = new Set(["self", "nominee", "guardian"]);
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,63}$/;
const allow = createRateLimiter(5, 10 * 60_000);

function reference() {
  const random = crypto.randomUUID().slice(0, 8).toUpperCase();
  return `DR-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${random}`;
}

export default async function handler(req, res) {
  if (!applyCors(req, res)) return;
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!allow(clientIp(req))) {
    return res.status(429).json({ error: "Too many requests. Please email " + GRIEVANCE_OFFICER.email });
  }

  const body = parseBody(req);
  if (!body) return res.status(400).json({ error: "Invalid request." });
  // Honeypot: bots fill hidden fields. Respond generically.
  if (body.website) return res.status(400).json({ error: "Invalid request." });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const errors = [];
  if (!name || name.length > 100) errors.push("name");
  if (!EMAIL.test(email) || email.length > 254) errors.push("email");
  if (!TYPES.has(body.requestType)) errors.push("requestType");
  if (!RELATIONS.has(body.relation)) errors.push("relation");
  if (details.length > 2000) errors.push("details");
  if (body.consent !== true) errors.push("consent");
  if (errors.length) return res.status(400).json({ error: "Please check the form.", fields: errors });

  const ref = reference();
  const payload = {
    reference: ref,
    receivedAt: new Date().toISOString(),
    noticeVersion: NOTICE_VERSION,
    requestType: body.requestType,
    relation: body.relation,
    name,
    email,
    details,
  };

  let delivered = false;
  const webhook = process.env.DATA_RIGHTS_WEBHOOK_URL;
  if (webhook && webhook.startsWith("https://")) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.DATA_RIGHTS_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.DATA_RIGHTS_WEBHOOK_TOKEN}` } : {}),
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      delivered = response.ok;
    } catch {
      delivered = false;
    }
  }

  // Log the reference and type only; never the requester's identity or details.
  console.log(JSON.stringify({ type: "data_rights_request", reference: ref, requestType: body.requestType, delivered }));

  return res.status(delivered ? 200 : 202).json({
    reference: ref,
    delivered,
    contact: GRIEVANCE_OFFICER.email,
  });
}
