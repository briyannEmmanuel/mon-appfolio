import type { Metadata } from "next";
import { updateProfile } from "@/app/admin/(protected)/actions/profile";
import { AdminProfileForm } from "@/components/admin/AdminProfileForm";
import { getProfile } from "@/lib/db/queries/profile";

export const metadata: Metadata = {
  title: "Profil",
};

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Profil</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Ces informations alimentent l’accueil, le pied de page et la page contact.
      </p>
      <AdminProfileForm
        action={updateProfile}
        defaults={{
          name: profile?.name ?? "",
          title: profile?.title ?? "",
          bio: profile?.bio ?? "",
          photoUrl: profile?.photoUrl ?? "",
          email: profile?.email ?? "",
          linkedin: profile?.linkedin ?? "",
          github: profile?.github ?? "",
        }}
      />
    </div>
  );
}
