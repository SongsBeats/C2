"use client";

import { CONSENT_PURPOSES } from "../lib/privacy-config";
import { getConsentState, hasConsent, recordConsent } from "../lib/consent";
import { useConsentSnapshot } from "../lib/use-consent";
import "./consent.css";

const ORDER = ["analytics", "marketing", "chatbot", "enquiry", "updates", "dataRights"];

// Lets a visitor see and withdraw every consent given from this browser
// (DPDP Act s.6(4): withdrawal must be as easy as giving consent).
export function ConsentCentre() {
  const snapshot = useConsentSnapshot();
  const state = snapshot === null ? {} : getConsentState();
  return (
    <div className="consent-centre" aria-live="polite">
      {ORDER.map((purpose) => {
        const on = snapshot !== null && hasConsent(purpose);
        const decided = Boolean(state[purpose]);
        return (
          <div className="consent-centre-row" key={purpose}>
            <div>
              <strong>{CONSENT_PURPOSES[purpose].label}</strong>
              <span>{CONSENT_PURPOSES[purpose].description}</span>
            </div>
            {on ? (
              <button type="button" className="consent-button" onClick={() => recordConsent(purpose, "withdrawn", "privacy-page")}>
                Withdraw
              </button>
            ) : (
              <span className={`consent-state${on ? " consent-state-on" : ""}`}>{decided ? "Not given / withdrawn" : "Not given"}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
