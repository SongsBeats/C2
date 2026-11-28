"use client";

import { NOTICE_VERSION } from "./privacy-config";

const STATE_KEY = "cvx-consent-state";
const RECORDS_KEY = "cvx-consent-records";
const ID_KEY = "cvx-consent-id";
const MAX_RECORDS = 200;
export const CONSENT_EVENT = "cvx-consent-change";
export const OPEN_SETTINGS_EVENT = "cvx-open-consent-settings";

function storage() {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

function read(key, fallback) {
  const store = storage();
  if (!store) return fallback;
  try {
    const value = JSON.parse(store.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  const store = storage();
  if (!store) return;
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: consent stays in memory for this page only.
  }
}

// Pseudonymous identifier linking a browser's consent records. Not tied to a person.
export function getConsentId() {
  const store = storage();
  let id = store?.getItem(ID_KEY);
  if (!id) {
    id = typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    store?.setItem(ID_KEY, id);
  }
  return id;
}

// Current state: { [purpose]: { granted, version, timestamp } }
export function getConsentState() {
  return read(STATE_KEY, {});
}

export function getConsentRecords() {
  return read(RECORDS_KEY, []);
}

// True only if consent was granted under the current notice version.
export function hasConsent(purpose) {
  const entry = getConsentState()[purpose];
  return Boolean(entry && entry.granted && entry.version === NOTICE_VERSION);
}

// True if the user has made any choice (grant or refusal) for this purpose under the current notice.
export function hasDecided(purpose) {
  const entry = getConsentState()[purpose];
  return Boolean(entry && entry.version === NOTICE_VERSION);
}

function sendRecord(record) {
  try {
    const body = JSON.stringify(record);
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/consent/", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/consent/", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  } catch {
    // The local record remains the source of truth if the network log fails.
  }
}

// Record a consent decision for one or more purposes.
// status: "granted" | "denied" | "withdrawn"
export function recordConsent(purposes, status, source) {
  const list = Array.isArray(purposes) ? purposes : [purposes];
  const timestamp = new Date().toISOString();
  const consentId = getConsentId();
  const state = getConsentState();
  const records = getConsentRecords();

  for (const purpose of list) {
    const record = { consentId, purpose, status, noticeVersion: NOTICE_VERSION, timestamp, source };
    state[purpose] = { granted: status === "granted", version: NOTICE_VERSION, timestamp };
    records.push(record);
    sendRecord(record);
  }

  write(STATE_KEY, state);
  write(RECORDS_KEY, records.slice(-MAX_RECORDS));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { purposes: list, status } }));
  }
}

export function openConsentSettings() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

// React-friendly subscription to consent state (for useSyncExternalStore).
export function subscribeConsent(callback) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function consentSnapshot() {
  return storage()?.getItem(STATE_KEY) ?? "";
}

// During static rendering there is no browser storage; components treat this as "unknown".
export const SERVER_SNAPSHOT = null;
export function serverConsentSnapshot() {
  return SERVER_SNAPSHOT;
}
