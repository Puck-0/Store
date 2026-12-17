"use client";

import { useSyncExternalStore } from "react";

// The shopper's EU size lives in this browser only (a convenience, not account data).
const KEY = "asport.size";
const listeners = new Set<() => void>();
let memory: string | null = null; // used when the browser blocks storage

function read(): string | null {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** The saved EU size, or null. Null on the server and on the first paint, so the markup always matches. */
export function useMySize() {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function setMySize(value: string | null) {
  memory = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    // storage blocked: the pick lives in memory until the page closes
  }
  listeners.forEach((f) => f());
}
