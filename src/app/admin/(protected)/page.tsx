import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin",
};

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Tableau de bord</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Gérez le profil, les projets, les designs, les médias (upload 20 Mo max), le CV PDF et les messages reçus.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        <li>
          <Link
            href="/admin/profil"
            className="block rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            Profil & liens
          </Link>
        </li>
        <li>
          <Link
            href="/admin/projets"
            className="block rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            Projets
          </Link>
        </li>
        <li>
          <Link
            href="/admin/designs"
            className="block rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            Designs
          </Link>
        </li>
        <li>
          <Link
            href="/admin/medias"
            className="block rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            Upload médias
          </Link>
        </li>
        <li>
          <Link
            href="/admin/cv"
            className="block rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            CV PDF
          </Link>
        </li>
        <li>
          <Link
            href="/admin/messages"
            className="block rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            Messages contact
          </Link>
        </li>
      </ul>
    </div>
  );
}
