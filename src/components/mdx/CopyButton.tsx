"use client";

import { useState } from "react";

interface CopyButtonProps {
  readonly code: string;
}

const RESET_DELAY_MS = 1600;

/**
 * Copies code snippets to the clipboard with inline status feedback.
 * @param props - Component props.
 * @returns Copy action button.
 */
export function CopyButton({ code }: CopyButtonProps) {
  const [hasCopied, setHasCopied] = useState(false);

  async function handleCopyCode(): Promise<void> {
    await navigator.clipboard.writeText(code);
    setHasCopied(true);
    window.setTimeout(() => setHasCopied(false), RESET_DELAY_MS);
  }

  return (
    <button
      type="button"
      onClick={handleCopyCode}
      className="rounded-xs border border-hairline-strong bg-canvas px-3 py-1 text-body-sm text-charcoal transition-colors hover:bg-surface"
    >
      {hasCopied ? "Tersalin" : "Salin"}
    </button>
  );
}
