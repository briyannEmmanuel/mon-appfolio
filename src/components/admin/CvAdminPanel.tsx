"use client";

import { useState } from "react";
import { setActiveCv } from "@/app/admin/(protected)/actions/cv";
import { AdminUploader } from "@/components/admin/AdminUploader";

type Props = {
  currentVersion: string | null;
};

export function CvAdminPanel({ currentVersion }: Props) {
  const [fileUrl, setFileUrl] = useState("");
  const [manualUrl, setManualUrl] = useState("");
  const [fileName, setFileName] = useState("CV.pdf");
  const [version, setVersion] = useState(currentVersion ?? "");
  const effectiveUrl = manualUrl.trim() || fileUrl;

  return (
    <div className="max-w-xl space-y-6">
      <AdminUploader
        kind="pdf"
        label="Envoyer un PDF (max 20 Mo)"
        onUploaded={({ url, originalName }) => {
          setFileUrl(url);
          setFileName(originalName.replace(/[^\w.\-àâäéèêëïîôùûüç ]+/gi, "_") || "CV.pdf");
        }}
      />
      <form action={setActiveCv} className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
        <input type="hidden" name="fileUrl" value={effectiveUrl} />
        <div>
          <label htmlFor="cv-manual-url" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Ou URL publique du PDF (sans upload)
          </label>
          <input
            id="cv-manual-url"
            type="url"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            placeholder="https://…"
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </div>
        <div>
          <label htmlFor="cv-fileName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Nom du fichier au téléchargement
          </label>
          <input
            id="cv-fileName"
            name="fileName"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </div>
        <div>
          <label htmlFor="cv-version" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Libellé de version (optionnel)
          </label>
          <input
            id="cv-version"
            name="version"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="2026-04"
          />
        </div>
        {!effectiveUrl ? (
          <p className="text-sm text-amber-800 dark:text-amber-200">
            Uploadez un PDF ou saisissez une URL publique vers le fichier.
          </p>
        ) : null}
        <p className="text-xs text-zinc-500">
          URL active : <span className="break-all">{effectiveUrl || "—"}</span>
        </p>
        <button
          type="submit"
          disabled={!effectiveUrl}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          Enregistrer comme CV actif
        </button>
      </form>
    </div>
  );
}
