// Single source of truth for privacy notice details, consent purposes and the
// grievance contact. Bump NOTICE_VERSION whenever the Privacy Notice or a
// consent purpose changes materially: users are then asked for consent again.
export const NOTICE_VERSION = "2026-11-28.2";
export const NOTICE_EFFECTIVE_DATE = "28 November 2026";

export const PRIVACY_EMAIL = "info@corevolvix.com";

// Legal entity (confirmed by the owner on 28 Nov 2026; matches MCA/ROC records).
// Single place to update. [LEGAL REVIEW] Verify against the MCA master data / certificate of incorporation.
export const LEGAL_ENTITY = {
  name: "COREVOLVIX PRIVATE LIMITED",
  brand: "Corevolvix",
  cin: "U62020TS2025PTC204933",
  roc: "Registrar of Companies, Hyderabad",
  incorporated: "9 October 2025",
  registeredAddress: "H No:177, Devender Nagar, Bachupalli (V), Kukatpally, Pragatinagar, Hyderabad, Telangana, India, 500090",
  jurisdictionCity: "Hyderabad, Telangana",
};

// Age of majority for the DPDP Act s.2(f): a "child" is under 18.
export const MINIMUM_AGE = 18;

// [LEGAL REVIEW] Appoint a Grievance Officer / contact person and replace the
// placeholder name before publishing.
export const GRIEVANCE_OFFICER = {
  name: "[Grievance Officer name — to be appointed]",
  title: "Grievance Officer, Corevolvix",
  email: PRIVACY_EMAIL,
  postalAddress: "COREVOLVIX PRIVATE LIMITED, H No:177, Devender Nagar, Bachupalli (V), Kukatpally, Pragatinagar, Hyderabad, Telangana, India, 500090",
  responseTime: "We aim to acknowledge within 7 days and resolve within 30 days (the DPDP Rules allow at most 90 days).",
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
