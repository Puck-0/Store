"use client";

import { useState } from "react";
import { Icon } from "./icons";

/** Copies text (for example an address to paste into a courier form) and confirms for a moment. */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked (insecure context or permissions): leave the button as it is.
    }
  }
  return (
    <button type="button" onClick={copy} aria-live="polite" className="chip min-h-10! self-start">
      <Icon name="copy" className="size-4" /> {copied ? done : label}
    </button>
  );
}
