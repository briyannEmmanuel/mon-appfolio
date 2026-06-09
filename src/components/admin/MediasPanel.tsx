"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AdminCopyUrlButton } from "@/components/admin/AdminCopyUrlButton";
import { AdminUploader } from "@/components/admin/AdminUploader";

type UploadResult = { url: string; size: number; originalName: string };

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

function isImageUrl(url: string) {
  return /\.(jpe?g|png|webp|svg)$/i.test(url);
}

export function MediasPanel() {
  const router = useRouter();
  const [last, setLast] = useState<UploadResult | null>(null);

  function onUploaded(payload: UploadResult) {
    setLast(payload);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <section className="admin-glass-card overflow-hidden">
        <div className="admin-card-header">
          <h2 className="admin-section-title">Envoyer un fichier</h2>
          <p className="mt-0.5 text-xs text-slate-500">JPEG, PNG, WebP, SVG — 20 Mo max</p>
        </div>
        <div className="admin-upload-zone p-5">
          <AdminUploader kind="image" label="Choisir une image" onUploaded={onUploaded} />
        </div>
      </section>

      {last ? (
        <section className="admin-glass-card overflow-hidden">
          <div className="admin-card-header">
            <h2 className="admin-section-title">Dernier envoi</h2>
          </div>
          <div className="p-4">
            {isImageUrl(last.url) ? (
              <div className="admin-media-card-thumb mb-3 aspect-video w-full rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={last.url} alt="" className="h-full w-full object-contain p-2" />
              </div>
            ) : null}
            <p className="text-xs text-slate-500">{formatSize(last.size)}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <AdminCopyUrlButton url={last.url} />
              <a href={last.url} target="_blank" rel="noreferrer" className="admin-btn-secondary text-xs">
                Ouvrir
              </a>
            </div>
            <p className="admin-form-section-desc mt-3">
              Utilisez « Copier l&apos;URL » pour coller dans vos projets ou designs :{" "}
              <code className="admin-code">URL | texte alternatif</code>
            </p>
          </div>
        </section>
      ) : null}

      <div className="admin-glass-card p-4">
        <p className="text-xs leading-relaxed text-slate-500">
          Fichiers stockés dans <code className="admin-code">/public/uploads</code>, servis sous{" "}
          <code className="admin-code">/uploads/…</code>. En cas de fichier trop lourd ou de type interdit, le serveur
          renvoie une erreur explicite.
        </p>
      </div>
    </div>
  );
}
