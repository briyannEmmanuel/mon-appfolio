import type { Metadata } from "next";
import { deleteCvFile, setActiveCvById } from "@/app/admin/(protected)/actions/cv";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CvAdminPanel } from "@/components/admin/CvAdminPanel";
import { getActiveCvAdmin, listCvFilesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "CV (admin)",
};

export default async function AdminCvPage() {
  const [current, files] = await Promise.all([getActiveCvAdmin(), listCvFilesAdmin()]);

  return (
    <div>
      <AdminPageHeader
        title="Fichier CV"
        description="Un seul CV actif à la fois. L’upload remplace l’entrée précédente côté public (page CV + téléchargement)."
      />
      {current ? (
        <div className="admin-card mt-4 p-4 text-sm">
          <p className="font-medium text-slate-900">CV actuel</p>
          <p className="mt-1 break-all text-slate-600">{current.fileUrl}</p>
          <p className="mt-1 text-xs text-slate-500">
            Téléchargement : {current.fileName}
            {current.version ? ` · ${current.version}` : ""}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-slate-500">Aucun CV actif en base.</p>
      )}
      <div className="mt-8">
        <CvAdminPanel currentVersion={current?.version ?? null} />
      </div>
      <div className="mt-8 admin-card">
        <div className="border-b border-sky-200/80 px-4 py-3">
          <h2 className="admin-section-title">Historique des versions</h2>
        </div>
        {files.length === 0 ? (
          <p className="p-4 text-sm text-slate-500">Aucun fichier enregistré.</p>
        ) : (
          <ul className="admin-list-divider divide-y">
            {files.map((file) => (
              <li key={file.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">{file.fileName}</p>
                  <p className="truncate text-xs text-slate-500">
                    {file.version ? `${file.version} · ` : ""}
                    {file.fileUrl}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  {file.isActive ? (
                    <span className="admin-badge-active">Actif</span>
                  ) : (
                    <form action={setActiveCvById}>
                      <input type="hidden" name="id" value={file.id} />
                      <button type="submit" className="admin-link-action">
                        Activer
                      </button>
                    </form>
                  )}
                  <form action={deleteCvFile}>
                    <input type="hidden" name="id" value={file.id} />
                    <button type="submit" className="font-medium text-red-600 underline">
                      Supprimer
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
