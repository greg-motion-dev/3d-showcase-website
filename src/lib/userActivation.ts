"use client";

// Tracks whether the visitor has scrolled or otherwise interacted with the
// page. Heavy media (videos) waits for this, so headless scanners and
// visitors who never scroll don't download it.
import { useSyncExternalStore } from "react";

const EVENTS = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"];
const OPTIONS: AddEventListenerOptions = { passive: true, capture: true };

let activated = false;
let attached = false;
const listeners = new Set<() => void>();

function activate() {
  if (activated) return;
  activated = true;
  EVENTS.forEach((e) => window.removeEventListener(e, activate, OPTIONS));
  listeners.forEach((listener) => listener());
}

function attach() {
  if (attached || typeof window === "undefined") return;
  attached = true;
  // Reloaded mid-page or opened via a #section link: already scrolled.
  if (window.scrollY > 0) {
    activated = true;
    return;
  }
  EVENTS.forEach((e) => window.addEventListener(e, activate, OPTIONS));
}

export function subscribeUserActivation(listener: () => void) {
  attach();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const isUserActivated = () => activated;

export function useUserActivation() {
  return useSyncExternalStore(
    subscribeUserActivation,
    isUserActivated,
    () => false,
  );
}
