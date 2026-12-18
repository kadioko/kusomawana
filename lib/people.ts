"use client";

import { useSyncExternalStore } from "react";
import { setLocalStorageItem } from "@/lib/use-local-storage";

/** The person who owns the built-in OIT 113 course content. */
export const OWNER = "Kadioko";

export const USER_KEY = "kusoma-wana-user";
export const PEOPLE_KEY = "kusoma-wana-people";
export const DEFAULT_PEOPLE = [OWNER, "AJ", "Joshua", "Jennifer", "Grace"];
/** Defaults added after some devices had already saved their own list. */
const LATER_DEFAULTS = ["Grace"];
/** The owner before Kadioko. Their custom topics move to the owner once. */
const PREVIOUS_OWNER = "AJ";
/** Marks that a device has had the latest upgrade to its saved people list. */
export const PEOPLE_VERSION_KEY = "kusoma-wana-people-version";
const PEOPLE_VERSION = "3";
const TOPICS_KEY_PREFIX = "kusoma-wana-topics";
const PROGRESS_KEY_PREFIX = "kusoma-wana-progress";

/** Stored people list. Falls back to the defaults the first time, and always keeps the owner. */
export function readPeople(raw: string | null): string[] {
  if (!raw) return DEFAULT_PEOPLE;
  try {
    const values: unknown = JSON.parse(raw);
    if (!Array.isArray(values)) return DEFAULT_PEOPLE;
    const names = values.filter((v): v is string => typeof v === "string");
    return [...new Set([OWNER, ...names])];
  } catch {
    return DEFAULT_PEOPLE;
  }
}

/**
 * Runs once per device. A device that saved its people list before Grace became a default would never
 * see her, so she is appended to that list. Only the later defaults are added, so a person removed in
 * Settings stays removed.
 */
export function addLaterDefaults() {
  let raw: string | null;
  try {
    if (window.localStorage.getItem(PEOPLE_VERSION_KEY) === PEOPLE_VERSION) return;
    raw = window.localStorage.getItem(PEOPLE_KEY);
  } catch {
    return;
  }
  if (raw) {
    try {
      const values: unknown = JSON.parse(raw);
      if (Array.isArray(values)) {
        const names = values.filter((v): v is string => typeof v === "string");
        const missing = LATER_DEFAULTS.filter(
          (name) => !names.some((n) => n.toLocaleLowerCase() === name.toLocaleLowerCase()),
        );
        if (missing.length > 0) setLocalStorageItem(PEOPLE_KEY, JSON.stringify([...names, ...missing]));
      }
    } catch {
      // A damaged list is left alone. readPeople already falls back to the defaults.
    }
  }
  // AJ owned the course before Kadioko. Carry AJ's custom topics over to the owner, once, if the owner has none.
  try {
    const previous = window.localStorage.getItem(topicsStorageKey(PREVIOUS_OWNER));
    if (previous && !window.localStorage.getItem(topicsStorageKey(OWNER))) {
      setLocalStorageItem(topicsStorageKey(OWNER), previous);
    }
  } catch {
    // Storage unavailable, so there is nothing to carry over.
  }
  setLocalStorageItem(PEOPLE_VERSION_KEY, PEOPLE_VERSION);
}

export function normalizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

/** Storage key for a person's own topics. */
export function topicsStorageKey(name: string): string {
  return `${TOPICS_KEY_PREFIX}:${encodeURIComponent(name.toLocaleLowerCase())}`;
}

/** Storage key for a person's progress. The owner keeps the original key from before people had spaces. */
export function progressStorageKey(name: string | null): string {
  if (!name || name === OWNER) return PROGRESS_KEY_PREFIX;
  return `${PROGRESS_KEY_PREFIX}:${encodeURIComponent(name.toLocaleLowerCase())}`;
}

// ---------------------------------------------------------------------------
// "Chosen this visit": the picker is shown again after every page load, but
// once someone has picked a name, moving between pages keeps them signed in.
// ---------------------------------------------------------------------------

let chosenThisVisit = false;
const chosenListeners = new Set<() => void>();

function subscribeChosen(listener: () => void) {
  chosenListeners.add(listener);
  return () => {
    chosenListeners.delete(listener);
  };
}

function setChosenThisVisit(value: boolean) {
  chosenThisVisit = value;
  for (const listener of chosenListeners) listener();
}

export function useChosenThisVisit(): boolean {
  return useSyncExternalStore(
    subscribeChosen,
    () => chosenThisVisit,
    () => false,
  );
}

/** Make `name` the active person and open their study space. */
export function choosePerson(name: string) {
  setLocalStorageItem(USER_KEY, name);
  setChosenThisVisit(true);
}

/** Go back to the people screen. */
export function leaveStudy() {
  setLocalStorageItem(USER_KEY, null);
  setChosenThisVisit(false);
}
