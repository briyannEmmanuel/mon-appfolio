"use client";

import { useState } from "react";

type Props = {
  kind: "image" | "pdf";
  label: string;
  onUploaded: (payload: { url: string; size: number; originalName: string }) => void;
};

export function AdminUploader({ kind, label, onUploaded }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.set("file", file);
      fd.set("kind", kind);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = (await res.json().catch(() => ({}))) as { error?: string; url?: string; size?: number };
      if (!res.ok) {
        setError(json.error ?? "Échec de l’upload.");
        return;
      }
      if (json.url && typeof json.size === "number") {
        onUploaded({ url: json.url, size: json.size, originalName: file.name });
      }
    } catch {
      setError("Erreur réseau.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>
      <input
        type="file"
        accept={kind === "pdf" ? "application/pdf" : "image/jpeg,image/png,image/webp,image/svg+xml"}
        onChange={onChange}
        disabled={busy}
        className="block w-full text-sm text-zinc-600 file:mr-4 file:rounded-md file:border-0 file:bg-zinc-100 file:px-3 file:py-2 file:text-sm file:font-medium dark:text-zinc-400 dark:file:bg-zinc-800"
      />
      {busy ? <p className="text-xs text-zinc-500">Envoi en cours (max 20 Mo)…</p> : null}
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
