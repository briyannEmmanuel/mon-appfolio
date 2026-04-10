"use client";

import { useState } from "react";
import { AdminUploader } from "@/components/admin/AdminUploader";

export function MediasPanel() {
  const [last, setLast] = useState<{ url: string; size: number; originalName: string } | null>(null);

  return (
    <div className="max-w-xl space-y-6">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Formats : JPEG, PNG, WebP, SVG. Taille max <strong>20 Mo</strong> par fichier. Les fichiers sont enregistrés
        sous <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">/public/uploads</code> et accessibles en{" "}
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">/uploads/…</code> sur le site.
      </p>
      <AdminUploader
        kind="image"
        label="Envoyer une image"
        onUploaded={(p) => setLast(p)}
      />
      {last ? (
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Dernier fichier</p>
          <p className="mt-1 break-all text-sm text-zinc-600 dark:text-zinc-400">{last.url}</p>
          <p className="mt-1 text-xs text-zinc-500">
            {last.originalName} — {(last.size / 1024).toFixed(1)} Ko
          </p>
          <p className="mt-3 text-xs text-zinc-500">
            Copiez l’URL dans les champs « images » des projets ou designs (une ligne par fichier :{" "}
            <code className="rounded bg-zinc-100 px-0.5 dark:bg-zinc-800">URL | texte alternatif</code>).
          </p>
        </div>
      ) : null}
    </div>
  );
}
