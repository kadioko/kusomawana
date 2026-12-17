"use client";

import { useSyncExternalStore } from "react";
import { setLocalStorageItem } from "@/lib/use-local-storage";

/** The person who owns the built-in OIT 113 course content. */
export const OWNER = "AJ";

export const USER_KEY = "kusoma-wana-user";
export const PEOPLE_KEY = "kusoma-wana-people";
export const DEFAULT_PEOPLE = [OWNER, "Joshua", "Jennifer"];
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
