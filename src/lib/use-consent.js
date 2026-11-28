"use client";

import { useSyncExternalStore } from "react";
import { consentSnapshot, serverConsentSnapshot, subscribeConsent } from "./consent";

// Returns the raw consent snapshot: null while rendering on the server /
// before hydration, otherwise the stored state string ("" if none yet).
export function useConsentSnapshot() {
  return useSyncExternalStore(subscribeConsent, consentSnapshot, serverConsentSnapshot);
}
