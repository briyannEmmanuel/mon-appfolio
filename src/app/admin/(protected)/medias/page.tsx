import type { Metadata } from "next";
import { deleteMediaFile } from "@/app/admin/(protected)/actions/medias";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminMediaCard } from "@/components/admin/AdminMediaCard";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { MediasPanel } from "@/components/admin/MediasPanel";
import { listPublicUploads } from "@/lib/uploads/list-public-uploads";

export const metadata: Metadata = {
  title: "Médias",
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

function isImageFile(name: string) {
  return /\.(jpe?g|png|webp|svg)$/i.test(name);
}

export default async function AdminMediasPage() {
  const files = await listPublicUploads();

  return (
    <div>
      <AdminPageHeader
        title="Médias"
        description="Bibliothèque de fichiers uploadés pour vos projets, designs et contenus."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr] lg:items-start">
        <MediasPanel />

        <section className="admin-glass-card min-w-0 overflow-hidden">
          <div className="admin-card-header flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="admin-section-title">Bibliothèque</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {files.length} fichier{files.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {files.length === 0 ? (
            <AdminEmptyState
              title="Aucun fichier"
              description="Uploadez une image à gauche pour commencer votre bibliothèque."
            />
          ) : (
            <ul className="admin-media-grid p-4">
              {files.map((file) => {
                const isImage = isImageFile(file.name);
                return (
                <li key={file.name}>
                  <AdminMediaCard
                    url={file.url}
                    sizeLabel={formatSize(file.size)}
                    isImage={isImage}
                    deleteForm={
                      <form action={deleteMediaFile}>
                        <input type="hidden" name="name" value={file.name} />
                        <button
                          type="submit"
                          className="admin-media-card-action admin-media-card-action--danger"
                          aria-label="Supprimer"
                        >
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.75}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </form>
                    }
                  />
                </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
