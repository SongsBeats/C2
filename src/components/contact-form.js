"use client";

import { ArrowRight, MailCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { recordConsent } from "../lib/consent";
import { MINIMUM_AGE } from "../lib/privacy-config";
import { ConsentNotice } from "./consent-notice";
import "./consent.css";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // DPDP: record each purpose separately. Enquiry consent is required (native
    // validation blocks submit otherwise); updates consent is optional.
    recordConsent("enquiry", "granted", "contact-form");
    if (data.get("consent-updates") === "on") recordConsent("updates", "granted", "contact-form");
    const subject = `Website enquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Work email: ${data.get("email")}`,
      `Company: ${data.get("company")}`,
      `Role: ${data.get("role")}`,
      `Area of interest: ${data.get("interest")}`,
      "",
      String(data.get("message")),
      "",
      `Confirmed age ${MINIMUM_AGE}+: yes`,
      `Consent - respond to enquiry: yes`,
      `Consent - service updates: ${data.get("consent-updates") === "on" ? "yes" : "no"}`,
    ].join("\n");

    setSubmitted(true);
    window.location.href = `mailto:info@corevolvix.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} data-reveal>
      <div className="form-row">
        <label className="form-field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="form-field">
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label className="form-field">
          <span>Company</span>
          <input name="company" type="text" autoComplete="organization" required />
        </label>
        <label className="form-field">
          <span>Role</span>
          <input name="role" type="text" autoComplete="organization-title" />
        </label>
      </div>
      <label className="form-field">
        <span>Area of interest</span>
        <select name="interest" defaultValue="" required>
          <option value="" disabled>Select a capability</option>
          <option>Business Process Consulting</option>
          <option>Technology Consulting</option>
          <option>Artificial Intelligence &amp; Intelligent Automation</option>
          <option>Enterprise &amp; Technology Architecture</option>
          <option>GCC Setup &amp; Advisory</option>
          <option>Other</option>
        </select>
      </label>
      <label className="form-field">
        <span>How can we help?</span>
        <textarea name="message" rows={6} required />
      </label>
      <fieldset className="consent-fieldset">
        <legend>Your consent</legend>
        <ConsentNotice
          data="name, work email, company, role (optional), area of interest and your message"
          purpose="to reply to your enquiry. Updates are sent only if you tick the optional box below"
          recipients="our mailbox provider (Zoho Mail) and your own email provider; not sold or shared for advertising"
          retention="up to 24 months after our last contact"
        />
        <label className="consent-check">
          <input name="consent-enquiry" type="checkbox" required />
          <span>
            I agree that Corevolvix may use the details above to respond to my enquiry, as described in the{" "}
            <Link href="/privacy/">Privacy Notice</Link>. (Required)
          </span>
        </label>
        <label className="consent-check">
          <input name="consent-age" type="checkbox" required />
          <span>I confirm that I am {MINIMUM_AGE} years of age or older. (Required)</span>
        </label>
        <label className="consent-check">
          <input name="consent-updates" type="checkbox" />
          <span>I would like to receive occasional emails about Corevolvix services and insights. (Optional — withdraw any time)</span>
        </label>
      </fieldset>
      <div className="form-submit">
        <button type="submit" className="button">
          Send enquiry <ArrowRight size={18} aria-hidden="true" />
        </button>
        {submitted && (
          <p className="form-status" role="status">
            <MailCheck size={20} aria-hidden="true" />
            <span>Your email app is opening. Review and send your enquiry there.</span>
          </p>
        )}
      </div>
    </form>
  );
}
