"use client";

import { useState } from "react";

type Props = {
  url: string;
};

export function AdminCopyUrlButton({ url }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <button type="button" onClick={copy} className="admin-btn-secondary text-xs">
      {copied ? "Copié" : "Copier l'URL"}
    </button>
  );
}
