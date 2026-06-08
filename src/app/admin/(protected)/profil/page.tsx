import type { Metadata } from "next";
import { updateProfile } from "@/app/admin/(protected)/actions/profile";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminProfileForm } from "@/components/admin/AdminProfileForm";
import { getProfile } from "@/lib/db/queries/profile";

export const metadata: Metadata = {
  title: "Profil",
};

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div>
      <AdminPageHeader
        title="Profil"
        description="Ces informations alimentent l’accueil, le pied de page et la page contact."
      />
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
