// Single source of truth for privacy notice details, consent purposes and the
// grievance contact. Bump NOTICE_VERSION whenever the Privacy Notice or a
// consent purpose changes materially: users are then asked for consent again.
export const NOTICE_VERSION = "2026-11-28";
export const NOTICE_EFFECTIVE_DATE = "28 November 2026";

export const PRIVACY_EMAIL = "info@corevolvix.com";

// [LEGAL REVIEW] Appoint a Grievance Officer / contact person and replace the
// placeholder name before publishing.
export const GRIEVANCE_OFFICER = {
  name: "[Grievance Officer name — to be appointed]",
  title: "Grievance Officer, Corevolvix",
  email: PRIVACY_EMAIL,
  responseTime: "We aim to respond within 7 days and resolve within 30 days.",
};

// [LEGAL REVIEW] Verify the Board URL and complaint route before publishing.
export const DPB_URL = "https://dpbi.gov.in";

// Per-purpose consent. Essential purposes are not consent-based.
export const CONSENT_PURPOSES = {
  essential: {
    label: "Strictly necessary",
    description: "Remembers your privacy choices. Always on; no tracking.",
    essential: true,
  },
  analytics: {
    label: "Analytics",
    description: "Helps us understand how the site is used. No analytics tools are active today; if we add any, they will only load with this consent.",
  },
  marketing: {
    label: "Marketing",
    description: "Advertising or remarketing pixels. None are active today; they will only load with this consent.",
  },
  chatbot: {
    label: "AI chat assistant",
    description: "Sends the messages you type to Google's Gemini API so the assistant can reply.",
  },
  enquiry: {
    label: "Responding to your enquiry",
    description: "Uses the details in the contact form to reply to you.",
  },
  updates: {
    label: "Service updates",
    description: "Occasional emails about Corevolvix services and insights.",
  },
  dataRights: {
    label: "Handling your data-rights request",
    description: "Uses the details you give to verify and act on your request.",
  },
};

// Purposes controlled from the consent banner.
export const BANNER_PURPOSES = ["analytics", "marketing"];
