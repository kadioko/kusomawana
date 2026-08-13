"use client";

import { useSyncExternalStore } from "react";

type Listener = (key: string) => void;

const listeners = new Set<Listener>();

function emit(key: string) {
  for (const listener of listeners) listener(key);
}

function subscribe(key: string, onChange: () => void) {
  const wrapped: Listener = (changedKey) => {
    if (changedKey === key) onChange();
  };
  listeners.add(wrapped);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === key) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(wrapped);
    window.removeEventListener("storage", onStorage);
  };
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
  emit(key);
}