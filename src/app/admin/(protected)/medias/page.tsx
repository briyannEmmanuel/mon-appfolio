import type { Metadata } from "next";
import { deleteMediaFile } from "@/app/admin/(protected)/actions/medias";
import { MediasPanel } from "@/components/admin/MediasPanel";
import { listPublicUploads } from "@/lib/uploads/list-public-uploads";

export const metadata: Metadata = {
  title: "Médias",
};

export default async function AdminMediasPage() {
  const files = await listPublicUploads();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Médias</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Upload sécurisé côté serveur : types autorisés, taille max <strong>20 Mo</strong>. Réponses d’erreur explicites
        (413 / 415) si dépassement ou type interdit.
      </p>
      <div className="mt-8">
        <MediasPanel />
      </div>
      <div className="mt-8 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Fichiers uploadés</h2>
        </div>
        {files.length === 0 ? (
          <p className="p-4 text-sm text-zinc-500">Aucun fichier trouvé dans /public/uploads.</p>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {files.map((file) => (
              <li key={file.name} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">{file.name}</p>
                  <p className="truncate text-xs text-zinc-500">
                    {file.url} · {(file.size / 1024).toFixed(1)} Ko
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <a href={file.url} target="_blank" className="font-medium text-zinc-700 underline dark:text-zinc-300">
                    Ouvrir
                  </a>
                  <form action={deleteMediaFile}>
                    <input type="hidden" name="name" value={file.name} />
                    <button type="submit" className="font-medium text-red-600 underline dark:text-red-400">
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
