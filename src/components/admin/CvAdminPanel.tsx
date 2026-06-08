"use client";

import { useState } from "react";
import { setActiveCv } from "@/app/admin/(protected)/actions/cv";
import { AdminUploader } from "@/components/admin/AdminUploader";
import {
  adminBtnPrimaryClass,
  adminCardClass,
  adminInputClass,
  adminLabelClass,
} from "@/lib/admin/ui-classes";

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
      <form action={setActiveCv} className={`${adminCardClass} space-y-4 p-6`}>
        <input type="hidden" name="fileUrl" value={effectiveUrl} />
        <div>
          <label htmlFor="cv-manual-url" className={adminLabelClass}>
            Ou URL publique du PDF (sans upload)
          </label>
          <input
            id="cv-manual-url"
            type="url"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            placeholder="https://…"
            className={adminInputClass}
          />
        </div>
        <div>
          <label htmlFor="cv-fileName" className={adminLabelClass}>
            Nom du fichier au téléchargement
          </label>
          <input
            id="cv-fileName"
            name="fileName"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            required
            className={adminInputClass}
          />
        </div>
        <div>
          <label htmlFor="cv-version" className={adminLabelClass}>
            Libellé de version (optionnel)
          </label>
          <input
            id="cv-version"
            name="version"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className={adminInputClass}
            placeholder="2026-04"
          />
        </div>
        {!effectiveUrl ? (
          <p className="text-sm text-amber-800">
            Uploadez un PDF ou saisissez une URL publique vers le fichier.
          </p>
        ) : null}
        <p className="text-xs text-slate-500">
          URL active : <span className="break-all">{effectiveUrl || "—"}</span>
        </p>
        <button type="submit" disabled={!effectiveUrl} className={adminBtnPrimaryClass}>
          Enregistrer comme CV actif
        </button>
      </form>
    </div>
  );
}
