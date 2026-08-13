"use client";

import { useSyncExternalStore } from "react";

function subscribe(key: string, onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getSnapshot(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

export function useLocalStorageItem(key: string): string | null {
  return useSyncExternalStore(
    (onChange) => subscribe(key, onChange),
    () => getSnapshot(key),
    getServerSnapshot,
  );
}

export function setLocalStorageItem(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // storage unavailable — ignore
  }
}