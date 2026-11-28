"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MailCheck } from "lucide-react";
import { recordConsent } from "../lib/consent";
import { GRIEVANCE_OFFICER } from "../lib/privacy-config";
import { ConsentNotice } from "./consent-notice";
import "./consent.css";

const REQUEST_TYPES = [
  ["access", "Access a summary of my personal data"],
  ["correction", "Correct, complete or update my data"],
  ["erasure", "Erase my personal data"],
  ["withdraw", "Withdraw my consent"],
  ["nominate", "Nominate someone to act for me"],
  ["grievance", "Raise a grievance"],
];

function openEmail(payload, reference) {
  const label = REQUEST_TYPES.find(([value]) => value === payload.requestType)?.[1] || payload.requestType;
  const subject = `Data-rights request ${reference ? `(${reference}) ` : ""}- ${label}`;
  const body = [
    `Request type: ${label}`,
    `Requesting as: ${payload.relation}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    reference ? `Reference: ${reference}` : null,
    payload.details ? `\nDetails:\n${payload.details}` : null,
  ].filter(Boolean).join("\n");
  window.location.href = `mailto:${GRIEVANCE_OFFICER.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function DataRightsForm() {
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      requestType: form.get("requestType"),
      relation: form.get("relation"),
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      details: String(form.get("details") || "").trim(),
      website: String(form.get("website") || ""),
      consent: form.get("consent") === "on",
    };
    recordConsent("dataRights", "granted", "data-rights-form");
    setBusy(true);
    try {
      const response = await fetch("/api/data-rights/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.delivered) {
        setStatus({ kind: "sent", reference: data.reference });
        event.target.reset();
      } else if (response.status === 400) {
        setStatus({ kind: "error", message: "Please check the form details and try again." });
      } else {
        // Not delivered by the server: fall back to an email draft and say so plainly.
        openEmail(payload, data.reference);
        setStatus({ kind: "email", reference: data.reference });
      }
    } catch {
      openEmail(payload);
      setStatus({ kind: "email" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} data-reveal>
      <label className="form-field">
        <span>What would you like to do?</span>
        <select name="requestType" defaultValue="" required>
          <option value="" disabled>Select a request</option>
          {REQUEST_TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="form-field">
        <span>I am making this request</span>
        <select name="relation" defaultValue="self" required>
          <option value="self">For myself</option>
          <option value="nominee">As a nominee</option>
          <option value="guardian">As a parent or lawful guardian</option>
        </select>
      </label>
      <div className="form-row">
        <label className="form-field">
          <span>Full name</span>
          <input name="name" type="text" autoComplete="name" maxLength={100} required />
        </label>
        <label className="form-field">
          <span>Email you used with us</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <label className="form-field">
        <span>Details (optional)</span>
        <textarea name="details" rows={5} maxLength={2000} placeholder="Tell us what you need. Please don't include ID documents here; we will ask if verification is needed." />
      </label>
      {/* Honeypot for bots; hidden from people and assistive technology. */}
      <label className="visually-hidden" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <fieldset className="consent-fieldset">
        <legend>Your consent</legend>
        <ConsentNotice
          data="name, email, request type, relationship and any details you add"
          purpose="to verify your identity and act on your request"
          recipients="our mailbox provider (Zoho Mail) and, if configured, our request-tracking tool"
          retention="3 years after your request is closed"
        />
        <label className="consent-check">
          <input name="consent" type="checkbox" required />
          <span>
            I agree that Corevolvix may use these details to verify and respond to my request, as described in the{" "}
            <Link href="/privacy/">Privacy Notice</Link>. (Required)
          </span>
        </label>
      </fieldset>
      <div className="form-submit">
        <button type="submit" className="button" disabled={busy}>
          Submit request <ArrowRight size={18} aria-hidden="true" />
        </button>
        {status?.kind === "sent" && (
          <p className="form-status" role="status"><MailCheck size={20} aria-hidden="true" /><span>Request received. Your reference is {status.reference}.</span></p>
        )}
        {status?.kind === "email" && (
          <p className="form-status" role="status">
            <MailCheck size={20} aria-hidden="true" />
            <span>
              Your email app is opening with the request filled in{status.reference ? ` (reference ${status.reference})` : ""}.
              Please review and send it to {GRIEVANCE_OFFICER.email}. It has not been sent yet.
            </span>
          </p>
        )}
        {status?.kind === "error" && <p className="form-error" role="alert">{status.message}</p>}
      </div>
    </form>
  );
}
