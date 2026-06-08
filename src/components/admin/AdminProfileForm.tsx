"use client";

import { useState } from "react";
import { AdminUploader } from "@/components/admin/AdminUploader";
import { adminBtnPrimaryClass, adminCardClass, adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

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

export function AdminProfileForm({ action, defaults }: Props) {
  const [photoUrl, setPhotoUrl] = useState(defaults.photoUrl);

  return (
    <form action={action} className={`${adminCardClass} mt-8 max-w-3xl space-y-6 p-6`}>
      <section className="space-y-4">
        <h2 className="admin-section-heading">Identite</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="name" className={adminLabelClass}>
              Nom *
            </label>
            <input id="name" name="name" required defaultValue={defaults.name} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="title" className={adminLabelClass}>
              Titre / accroche *
            </label>
            <input id="title" name="title" required defaultValue={defaults.title} className={adminInputClass} />
          </div>
        </div>
        <div>
          <label htmlFor="bio" className={adminLabelClass}>
            Bio *
          </label>
          <textarea id="bio" name="bio" required rows={5} defaultValue={defaults.bio} className={adminInputClass} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="admin-section-heading">Photo</h2>
        <AdminUploader
          kind="image"
          label="Uploader une photo de profil"
          onUploaded={({ url }) => setPhotoUrl(url)}
        />
        <input type="hidden" name="photoUrl" value={photoUrl} />
        {photoUrl ? (
          <div className="admin-card p-3">
            <p className="mb-2 text-xs text-slate-500">Apercu</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl}
              alt="Apercu photo de profil"
              className="h-20 w-20 rounded-full object-cover ring-2 ring-sky-400/50"
            />
          </div>
        ) : null}
      </section>

      <section className="space-y-4">
        <h2 className="admin-section-heading">Contact & reseaux</h2>
        <div>
          <label htmlFor="email" className={adminLabelClass}>
            Email public
          </label>
          <input id="email" name="email" type="email" defaultValue={defaults.email} className={adminInputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="linkedin" className={adminLabelClass}>
              LinkedIn
            </label>
            <input id="linkedin" name="linkedin" type="url" defaultValue={defaults.linkedin} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="github" className={adminLabelClass}>
              GitHub
            </label>
            <input id="github" name="github" type="url" defaultValue={defaults.github} className={adminInputClass} />
          </div>
        </div>
      </section>

      <button type="submit" className={adminBtnPrimaryClass}>
        Enregistrer le profil
      </button>
    </form>
  );
}
