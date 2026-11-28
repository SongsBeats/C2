"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ShieldCheck, X } from "lucide-react";
import { BANNER_PURPOSES, CONSENT_PURPOSES } from "../lib/privacy-config";
import { OPEN_SETTINGS_EVENT, getConsentState, hasConsent, hasDecided, recordConsent } from "../lib/consent";
import { useConsentSnapshot } from "../lib/use-consent";
import "./consent.css";

function initialChoices() {
  return Object.fromEntries(BANNER_PURPOSES.map((purpose) => [purpose, hasConsent(purpose)]));
}

export function ConsentBanner() {
  const snapshot = useConsentSnapshot();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [managing, setManaging] = useState(false);
  const [choices, setChoices] = useState({});

  useEffect(() => {
    function open() {
      setChoices(initialChoices());
      setManaging(true);
      setSettingsOpen(true);
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // Show until the visitor has decided under the current notice version.
  // snapshot === null means we are pre-hydration: render nothing.
  const undecided = snapshot !== null && !BANNER_PURPOSES.every(hasDecided);
  const visible = settingsOpen || undecided;

  const save = useCallback((next) => {
    const previous = getConsentState();
    const granted = BANNER_PURPOSES.filter((purpose) => next[purpose]);
    const refused = BANNER_PURPOSES.filter((purpose) => !next[purpose]);
    if (granted.length) recordConsent(granted, "granted", "consent-banner");
    // A refusal after an earlier grant is recorded as a withdrawal.
    const withdrawn = refused.filter((purpose) => previous[purpose]?.granted);
    const denied = refused.filter((purpose) => !previous[purpose]?.granted);
    if (withdrawn.length) recordConsent(withdrawn, "withdrawn", "consent-banner");
    if (denied.length) recordConsent(denied, "denied", "consent-banner");
    setSettingsOpen(false);
    setManaging(false);
  }, []);

  if (!visible) return null;

  const all = (value) => Object.fromEntries(BANNER_PURPOSES.map((purpose) => [purpose, value]));

  return (
    <section className="consent-banner" role="dialog" aria-modal="false" aria-labelledby="consent-title" aria-describedby="consent-description">
      <div className="consent-banner-head">
        <span className="consent-icon" aria-hidden="true"><ShieldCheck size={20} /></span>
        <h2 id="consent-title">Your privacy choices</h2>
        {managing && (
          <button type="button" className="consent-close" aria-label="Close privacy settings" onClick={() => { setSettingsOpen(false); setManaging(false); }}>
            <X size={18} />
          </button>
        )}
      </div>
      <p id="consent-description">
        We use only what is needed to run this site. Optional analytics or marketing tools load only if you allow them,
        and you can change your choice at any time from &ldquo;Privacy settings&rdquo; in the footer.
        See our <Link href="/privacy/">Privacy Notice</Link>.
      </p>

      {managing && (
        <fieldset className="consent-options">
          <legend className="visually-hidden">Choose optional purposes</legend>
          <label className="consent-option">
            <input type="checkbox" checked disabled />
            <span><strong>{CONSENT_PURPOSES.essential.label}</strong>{CONSENT_PURPOSES.essential.description}</span>
          </label>
          {BANNER_PURPOSES.map((purpose) => (
            <label className="consent-option" key={purpose}>
              <input
                type="checkbox"
                checked={Boolean(choices[purpose])}
                onChange={(event) => setChoices((current) => ({ ...current, [purpose]: event.target.checked }))}
              />
              <span><strong>{CONSENT_PURPOSES[purpose].label}</strong>{CONSENT_PURPOSES[purpose].description}</span>
            </label>
          ))}
        </fieldset>
      )}

      <div className="consent-actions">
        <button type="button" className="consent-button" onClick={() => save(all(false))}>Reject optional</button>
        <button type="button" className="consent-button" onClick={() => save(all(true))}>Accept all</button>
        {managing ? (
          <button type="button" className="consent-button consent-button-outline" onClick={() => save(choices)}>Save choices</button>
        ) : (
          <button type="button" className="consent-button consent-button-outline" onClick={() => { setChoices(initialChoices()); setManaging(true); }}>Manage choices</button>
        )}
      </div>
    </section>
  );
}

// Renders children (e.g. an analytics <Script>) only after the visitor has
// consented to that purpose under the current notice version. Use this for
// every non-essential tracker added in future.
export function ConsentGate({ purpose, children }) {
  const snapshot = useConsentSnapshot();
  const allowed = snapshot !== null && hasConsent(purpose);
  return allowed ? children : null;
}

export function ConsentSettingsButton({ className }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}>
      Privacy settings
    </button>
  );
}
