import type { Metadata } from "next";
import { deleteCvFile, setActiveCvById } from "@/app/admin/(protected)/actions/cv";
import { AdminCvActiveCard } from "@/components/admin/AdminCvActiveCard";
import { AdminCvFileRow } from "@/components/admin/AdminCvFileRow";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { TrashIcon } from "@/components/admin/adminIcons";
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

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr] lg:items-start">
        <CvAdminPanel
          currentId={current?.id ?? null}
          currentFileName={current?.fileName ?? null}
          currentVersion={current?.version ?? null}
          currentFileUrl={current?.fileUrl ?? null}
        />

        <div className="space-y-4">
          <section className="admin-glass-card overflow-hidden">
            <div className="admin-card-header">
              <h2 className="admin-section-title">CV actuel</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Fichier servi sur la page CV et le lien de téléchargement public.
              </p>
            </div>
            <div className="p-4">
              {current ? (
                <AdminCvActiveCard
                  fileName={current.fileName}
                  fileUrl={current.fileUrl}
                  version={current.version}
                  updatedAt={current.updatedAt}
                />
              ) : (
                <AdminEmptyState
                  title="Aucun CV actif"
                  description="Uploadez un PDF à gauche pour définir votre CV public."
                />
              )}
            </div>
          </section>

          <section className="admin-glass-card overflow-hidden">
            <div className="admin-card-header flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="admin-section-title">Historique</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {files.length} version{files.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {files.length === 0 ? (
              <AdminEmptyState
                title="Aucun fichier"
                description="Les versions précédentes apparaîtront ici après enregistrement."
              />
            ) : (
              <ul className="admin-content-list p-4 pt-0">
                {files.map((file) => (
                  <AdminCvFileRow
                    key={file.id}
                    fileName={file.fileName}
                    version={file.version}
                    updatedAt={file.updatedAt}
                    isActive={file.isActive}
                    actions={
                      <>
                        {!file.isActive ? (
                          <form action={setActiveCvById}>
                            <input type="hidden" name="id" value={file.id} />
                            <button type="submit" className="admin-cv-activate-btn">
                              Activer
                            </button>
                          </form>
                        ) : null}
                        <form action={deleteCvFile}>
                          <input type="hidden" name="id" value={file.id} />
                          <button
                            type="submit"
                            className="admin-list-action admin-list-action--danger"
                            aria-label="Supprimer"
                          >
                            <TrashIcon />
                          </button>
                        </form>
                      </>
                    }
                  />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
