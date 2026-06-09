"use client";

import { useState } from "react";
import { adminLabelClass } from "@/lib/admin/ui-classes";

type UploadPayload = { url: string; size: number; originalName: string };

type Props = {
  kind: "image" | "pdf";
  label: string;
  onUploaded: (payload: UploadPayload) => void;
  onFileSelect?: (payload: { originalName: string }) => void;
  multiple?: boolean;
  hint?: string;
};

async function uploadFile(file: File, kind: "image" | "pdf"): Promise<UploadPayload> {
  const fd = new FormData();
  fd.set("file", file);
  fd.set("kind", kind);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = (await res.json().catch(() => ({}))) as { error?: string; url?: string; size?: number };
  if (!res.ok) {
    throw new Error(json.error ?? "Échec de l'upload.");
  }
  if (!json.url || typeof json.size !== "number") {
    throw new Error("Réponse serveur invalide.");
  }
  return { url: json.url, size: json.size, originalName: file.name };
}

export function AdminUploader({ kind, label, onUploaded, onFileSelect, multiple = false, hint }: Props) {
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    setBusy(true);
    setError(null);
    setProgress(null);

    try {
      for (let index = 0; index < files.length; index += 1) {
        const file = files[index];
        if (files.length > 1) {
          setProgress(`Envoi ${index + 1}/${files.length}…`);
        }
        onFileSelect?.({ originalName: file.name });
        const result = await uploadFile(file, kind);
        onUploaded(result);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur réseau.");
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  return (
    <div className="space-y-3">
      <label className={adminLabelClass}>{label}</label>
      <label className="admin-upload-drop block cursor-pointer">
        <input
          type="file"
          accept={kind === "pdf" ? "application/pdf" : "image/jpeg,image/png,image/webp,image/svg+xml"}
          multiple={multiple}
          onChange={onChange}
          disabled={busy}
          className="sr-only"
        />
        <span className="admin-upload-drop-icon" aria-hidden>
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
        </span>
        <span className="mt-2 block text-sm font-medium text-slate-700">
          {progress ?? (busy
            ? "Envoi en cours…"
            : kind === "pdf"
              ? "Uploader votre CV ici"
              : multiple
                ? "Cliquez ou glissez une ou plusieurs images"
                : "Cliquez ou glissez une image ici")}
        </span>
        <span className="mt-1 block text-xs text-slate-400">
          {hint ?? "JPEG, PNG, WebP, SVG — 20 Mo max"}
        </span>
      </label>
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
