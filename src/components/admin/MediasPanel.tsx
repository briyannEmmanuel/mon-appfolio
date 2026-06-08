"use client";

import { useState } from "react";
import { AdminUploader } from "@/components/admin/AdminUploader";
import { adminCardClass, adminCodeClass, adminPageIntroClass } from "@/lib/admin/ui-classes";

export function MediasPanel() {
  const [last, setLast] = useState<{ url: string; size: number; originalName: string } | null>(null);

  return (
    <div className="max-w-xl space-y-6">
      <p className={adminPageIntroClass}>
        Formats : JPEG, PNG, WebP, SVG. Taille max <strong>20 Mo</strong> par fichier. Les fichiers sont enregistrés
        sous <code className={adminCodeClass}>/public/uploads</code> et accessibles en{" "}
        <code className={adminCodeClass}>/uploads/…</code> sur le site.
      </p>
      <div className={`${adminCardClass} p-4`}>
        <AdminUploader kind="image" label="Envoyer une image" onUploaded={(p) => setLast(p)} />
      </div>
      {last ? (
        <div className={`${adminCardClass} p-4`}>
          <p className="text-sm font-medium text-slate-900">Dernier fichier</p>
          <p className="mt-1 break-all text-sm text-slate-600">{last.url}</p>
          <p className="mt-1 text-xs text-slate-500">
            {last.originalName} — {(last.size / 1024).toFixed(1)} Ko
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Copiez l&apos;URL dans les champs « images » des projets ou designs (une ligne par fichier :{" "}
            <code className={adminCodeClass}>URL | texte alternatif</code>).
          </p>
        </div>
      ) : null}
    </div>
  );
}
