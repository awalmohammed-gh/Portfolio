"use client";

import { useEffect, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import styles from "./contact.module.css";

/** Copies a value to the clipboard and confirms it for a moment. */
export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the value is still visible to select by hand.
    }
  }

  return (
    <button type="button" onClick={copy} data-copied={copied} className={styles.iconButton}>
      {copied ? <LuCheck aria-hidden="true" className="size-4" /> : <LuCopy aria-hidden="true" className="size-4" />}
      <span className="sr-only">{copied ? "Copied" : label}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${value} copied to clipboard` : ""}
      </span>
    </button>
  );
}
