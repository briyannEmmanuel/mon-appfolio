import type { Metadata } from "next";
import { deleteMediaFile } from "@/app/admin/(protected)/actions/medias";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { MediasPanel } from "@/components/admin/MediasPanel";
import { listPublicUploads } from "@/lib/uploads/list-public-uploads";

export const metadata: Metadata = {
  title: "Médias",
};

export default async function AdminMediasPage() {
  const files = await listPublicUploads();

  return (
    <div>
      <AdminPageHeader
        title="Médias"
        description={
          <>
            Upload sécurisé côté serveur : types autorisés, taille max <strong>20 Mo</strong>. Erreurs explicites (413 /
            415) si dépassement ou type interdit.
          </>
        }
      />
      <div className="mt-6">
        <MediasPanel />
      </div>
      <div className="mt-8 admin-card">
        <div className="border-b border-sky-200/80 px-4 py-3">
          <h2 className="admin-section-title">Fichiers uploadés</h2>
        </div>
        {files.length === 0 ? (
          <p className="p-4 text-sm text-slate-500">Aucun fichier trouvé dans /public/uploads.</p>
        ) : (
          <ul className="admin-list-divider divide-y">
            {files.map((file) => (
              <li key={file.name} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">{file.name}</p>
                  <p className="truncate text-xs text-slate-500">
                    {file.url} · {(file.size / 1024).toFixed(1)} Ko
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <a href={file.url} target="_blank" className="font-medium text-slate-700 underline">
                    Ouvrir
                  </a>
                  <form action={deleteMediaFile}>
                    <input type="hidden" name="name" value={file.name} />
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
