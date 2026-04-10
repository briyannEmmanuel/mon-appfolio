import type { Metadata } from "next";
import { deleteCvFile, setActiveCvById } from "@/app/admin/(protected)/actions/cv";
import { CvAdminPanel } from "@/components/admin/CvAdminPanel";
import { getActiveCvAdmin, listCvFilesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "CV (admin)",
};

export default async function AdminCvPage() {
  const [current, files] = await Promise.all([getActiveCvAdmin(), listCvFilesAdmin()]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Fichier CV</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Un seul CV actif à la fois. L’upload remplace l’entrée précédente côté public (page CV + téléchargement).
      </p>
      {current ? (
        <div className="mt-4 rounded-lg border border-zinc-200 bg-white p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="font-medium text-zinc-900 dark:text-zinc-50">CV actuel</p>
          <p className="mt-1 break-all text-zinc-600 dark:text-zinc-400">{current.fileUrl}</p>
          <p className="mt-1 text-xs text-zinc-500">
            Téléchargement : {current.fileName}
            {current.version ? ` · ${current.version}` : ""}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">Aucun CV actif en base.</p>
      )}
      <div className="mt-8">
        <CvAdminPanel currentVersion={current?.version ?? null} />
      </div>
      <div className="mt-8 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Historique des versions</h2>
        </div>
        {files.length === 0 ? (
          <p className="p-4 text-sm text-zinc-500">Aucun fichier enregistré.</p>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {files.map((file) => (
              <li key={file.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">{file.fileName}</p>
                  <p className="truncate text-xs text-zinc-500">
                    {file.version ? `${file.version} · ` : ""}
                    {file.fileUrl}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  {file.isActive ? (
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                      Actif
                    </span>
                  ) : (
                    <form action={setActiveCvById}>
                      <input type="hidden" name="id" value={file.id} />
                      <button type="submit" className="font-medium text-zinc-700 underline dark:text-zinc-300">
                        Activer
                      </button>
                    </form>
                  )}
                  <form action={deleteCvFile}>
                    <input type="hidden" name="id" value={file.id} />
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
