"use client";

import { useState } from "react";
import { AdminUploader } from "@/components/admin/AdminUploader";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  defaults: {
    name: string;
    title: string;
    bio: string;
    photoUrl: string;
    email: string;
    linkedin: string;
    github: string;
  };
};

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-emerald-500/30 transition focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

export function AdminProfileForm({ action, defaults }: Props) {
  const [photoUrl, setPhotoUrl] = useState(defaults.photoUrl);

  return (
    <form action={action} className="mt-8 max-w-3xl space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Identite</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Nom *
            </label>
            <input id="name" name="name" required defaultValue={defaults.name} className={field} />
          </div>
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Titre / accroche *
            </label>
            <input id="title" name="title" required defaultValue={defaults.title} className={field} />
          </div>
        </div>
        <div>
          <label htmlFor="bio" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Bio *
          </label>
          <textarea id="bio" name="bio" required rows={5} defaultValue={defaults.bio} className={field} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Photo</h2>
        <AdminUploader
          kind="image"
          label="Uploader une photo de profil"
          onUploaded={({ url }) => setPhotoUrl(url)}
        />
        <input type="hidden" name="photoUrl" value={photoUrl} />
        {photoUrl ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-950/60">
            <p className="mb-2 text-xs text-zinc-500">Apercu</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl} alt="Apercu photo de profil" className="h-20 w-20 rounded-full object-cover ring-2 ring-emerald-500/30" />
          </div>
        ) : null}
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Contact & reseaux</h2>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Email public
          </label>
          <input id="email" name="email" type="email" defaultValue={defaults.email} className={field} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="linkedin" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              LinkedIn
            </label>
            <input id="linkedin" name="linkedin" type="url" defaultValue={defaults.linkedin} className={field} />
          </div>
          <div>
            <label htmlFor="github" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              GitHub
            </label>
            <input id="github" name="github" type="url" defaultValue={defaults.github} className={field} />
          </div>
        </div>
      </section>

      <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400">
        Enregistrer le profil
      </button>
    </form>
  );
}
