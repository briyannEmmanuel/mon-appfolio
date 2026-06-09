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
      <AdminPageHeader description="Complétez votre profil étape par étape — aperçu en direct à gauche." />
      <AdminProfileForm
        action={updateProfile}
        defaults={{
          name: profile?.name ?? "",
          title: profile?.title ?? "",
          bio: profile?.bio ?? "",
          valuesText: profile?.valuesText ?? "",
          workMethod: profile?.workMethod ?? "",
          photoUrl: profile?.photoUrl ?? "",
          email: profile?.email ?? "",
          linkedin: profile?.linkedin ?? "",
          github: profile?.github ?? "",
          behance: profile?.behance ?? "",
          dribbble: profile?.dribbble ?? "",
        }}
      />
    </div>
  );
}
