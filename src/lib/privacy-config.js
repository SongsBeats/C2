// Single source of truth for privacy notice details, consent purposes and the
// grievance contact. Bump NOTICE_VERSION whenever the Privacy Notice or a
// consent purpose changes materially: users are then asked for consent again.
export const NOTICE_VERSION = "2026-11-28.3";
export const NOTICE_EFFECTIVE_DATE = "28 November 2026";

export const PRIVACY_EMAIL = "info@corevolvix.com";

// Legal entity (confirmed by the owner on 28 Nov 2026; matches MCA/ROC records).
// Single place to update. Re-check against the MCA master data if any detail changes.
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

// Role-based contact (no personal name). Directors should ensure this inbox is monitored.
export const GRIEVANCE_OFFICER = {
  name: "Grievance Officer, COREVOLVIX PRIVATE LIMITED",
  title: "Grievance Officer",
  email: PRIVACY_EMAIL,
  postalAddress: "COREVOLVIX PRIVATE LIMITED, H No:177, Devender Nagar, Bachupalli (V), Kukatpally, Pragatinagar, Hyderabad, Telangana, India, 500090",
  responseTime: "We aim to acknowledge within 48 hours and resolve within 7 days (and in any case within the period permitted by law).",
};

export const DPB_URL = "https://dpbi.gov.in";

// Retention periods used in the Privacy Notice and consent notices.
export const RETENTION = {
  enquiries: "up to 1 year after our last contact, unless a contract or the law requires longer",
  updates: "until you withdraw consent, then removed within 30 days",
  chatbot: "not stored by us; any of our server logs of a chat request are kept for at most 30 days; Google may retain messages for a limited time under its Gemini API terms",
  consent: "for as long as the consent is active, and then for 3 years after it ends, or longer if the DPDP Rules require it",
  dataRights: "3 years after your request is closed",
  hosting: "according to Vercel's retention for our plan, and for no more than 1 year",
};

// Gemini API configuration assumed for the Privacy Notice.
// IMPORTANT: this site is described as using a paid / billing-enabled Gemini API
// tier (Google AI). If the project is switched to the free Gemini API tier,
// Google may use submitted content to improve its products. Update GEMINI_NOTICE
// and the Privacy Notice before using the free tier.
export const GEMINI_TIER = "paid";
export const GEMINI_NOTICE = "We use Google's Gemini API on a paid, billing-enabled plan. On that plan, Google does not use your chat messages to train its general models. Google may still retain messages for a limited period under its API terms, for example for abuse monitoring and security. If we ever used the free Gemini API tier, Google may use submitted content to improve its products, and we would update this notice first.";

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
