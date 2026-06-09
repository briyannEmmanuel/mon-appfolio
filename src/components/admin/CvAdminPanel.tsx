"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { persistActiveCv } from "@/app/admin/(protected)/actions/cv";
import { AdminUploader } from "@/components/admin/AdminUploader";
import { adminPathWithToast } from "@/lib/admin/toast";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

type Props = {
  currentId: string | null;
  currentFileName: string | null;
  currentVersion: string | null;
  currentFileUrl: string | null;
};

function sanitizeFileName(name: string) {
  return name.replace(/[^\w.\-àâäéèêëïîôùûüç ]+/gi, "_") || "CV.pdf";
}

function formatMonthLocal() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

/** Produit toujours un libellé différent du précédent (ex. 2026-04 → 2026-06, 2026-06 → 2026-06-2). */
function nextVersionLabel(previous: string) {
  const month = formatMonthLocal();
  const trimmed = previous.trim();
  if (!trimmed || !trimmed.startsWith(month)) return month;

  const match = trimmed.match(new RegExp(`^${month}(?:-(\\d+))?$`));
  if (!match) return `${month}-2`;

  const rev = match[1] ? parseInt(match[1], 10) + 1 : 2;
  return `${month}-${rev}`;
}

function deriveFileName(originalName: string, versionLabel: string) {
  const base = sanitizeFileName(originalName);
  const stem = base.replace(/\.pdf$/i, "") || "CV";
  if (/^cv$/i.test(stem) || stem.startsWith("CV_")) {
    return `CV_${versionLabel}.pdf`;
  }
  return base;
}

export function CvAdminPanel({
  currentId,
  currentFileName,
  currentVersion,
  currentFileUrl,
}: Props) {
  const router = useRouter();
  const [fileUrl, setFileUrl] = useState(currentFileUrl ?? "");
  const [manualUrl, setManualUrl] = useState("");
  const [fileName, setFileName] = useState(currentFileName ?? "CV.pdf");
  const [version, setVersion] = useState(currentVersion ?? "");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<string | null>(null);
  const versionRef = useRef(version);
  const effectiveUrl = manualUrl.trim() || fileUrl;

  versionRef.current = version;

  // Sync uniquement quand le CV actif change (nouvel enregistrement ou activation d'une version)
  useEffect(() => {
    setFileUrl(currentFileUrl ?? "");
    setFileName(currentFileName ?? "CV.pdf");
    setVersion(currentVersion ?? "");
    setManualUrl("");
    setPendingFile(null);
    setSaveError(null);
    setSaving(false);
  }, [currentId]);

  function applySelectedFile(originalName: string, previousVersion: string) {
    const versionLabel = nextVersionLabel(previousVersion);
    const name = deriveFileName(originalName, versionLabel);
    setManualUrl("");
    setPendingFile(originalName);
    setFileName(name);
    setVersion(versionLabel);
    versionRef.current = versionLabel;
    return { name, versionLabel };
  }

  async function persist(url: string, name: string, versionLabel: string) {
    const fd = new FormData();
    fd.set("fileUrl", url);
    fd.set("fileName", name);
    fd.set("version", versionLabel);
    await persistActiveCv(fd);
    setFileUrl(url);
    setPendingFile(null);
    router.push(adminPathWithToast("/admin/cv", "CV actif mis à jour."));
  }

  async function onUploaded({ url, originalName }: { url: string; originalName: string }) {
    const { name, versionLabel } = applySelectedFile(originalName, versionRef.current);
    setSaveError(null);
    setSaving(true);

    try {
      await persist(url, name, versionLabel);
    } catch {
      setSaveError("Impossible d'enregistrer le CV. Réessayez ou utilisez le bouton ci-dessous.");
      setSaving(false);
    }
  }

  function onFileSelect({ originalName }: { originalName: string }) {
    applySelectedFile(originalName, versionRef.current);
    setSaveError(null);
  }

  async function onManualSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!effectiveUrl) return;

    setSaveError(null);
    setSaving(true);

    try {
      await persist(effectiveUrl, fileName, version.trim());
    } catch {
      setSaveError("Impossible d'enregistrer le CV. Vérifiez les champs et réessayez.");
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="admin-glass-card overflow-hidden">
        <div className="admin-card-header">
          <h2 className="admin-section-title">Envoyer un PDF</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Les détails se remplissent à la sélection, puis le CV actif est enregistré.
          </p>
        </div>
        <div className="admin-upload-zone p-5">
          <AdminUploader
            kind="pdf"
            label="Choisir un fichier"
            onFileSelect={onFileSelect}
            onUploaded={onUploaded}
          />
        </div>
        {pendingFile ? (
          <p className="border-t border-sky-100/80 px-5 py-3 text-xs text-slate-600">
            Fichier sélectionné : <span className="font-medium text-slate-900">{pendingFile}</span>
            {version ? (
              <>
                {" "}
                · version <span className="font-medium text-slate-900">{version}</span>
              </>
            ) : null}
          </p>
        ) : null}
        {saving ? (
          <p className="border-t border-sky-100/80 px-5 py-3 text-xs font-medium text-sky-700">
            Enregistrement du CV en cours…
          </p>
        ) : null}
      </section>

      <section className="admin-glass-card p-5">
        <h2 className="admin-section-title">Détails du CV</h2>
        <p className="mt-1 text-xs text-slate-500">
          Nom et version mis à jour automatiquement — modifiables avant enregistrement manuel.
        </p>

        <form onSubmit={onManualSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="cv-manual-url" className={adminLabelClass}>
              Ou URL publique (sans upload)
            </label>
            <input
              id="cv-manual-url"
              type="url"
              value={manualUrl}
              onChange={(e) => {
                setManualUrl(e.target.value);
                if (e.target.value.trim()) setFileUrl("");
              }}
              placeholder="https://…"
              className={adminInputClass}
            />
          </div>

          <div>
            <label htmlFor="cv-fileName" className={adminLabelClass}>
              Nom au téléchargement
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
              Libellé de version
            </label>
            <input
              id="cv-version"
              name="version"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className={adminInputClass}
              placeholder={formatMonthLocal()}
            />
          </div>

          {!effectiveUrl && !saving ? (
            <p className="rounded-lg border border-amber-200/80 bg-amber-50/80 px-3 py-2 text-sm text-amber-900">
              Uploadez un PDF ou saisissez une URL publique pour continuer.
            </p>
          ) : null}

          {saveError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
              {saveError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={!effectiveUrl || saving}
            className="admin-btn-primary w-full sm:w-auto"
          >
            {saving ? "Enregistrement…" : "Enregistrer comme CV actif"}
          </button>
        </form>
      </section>
    </div>
  );
}
