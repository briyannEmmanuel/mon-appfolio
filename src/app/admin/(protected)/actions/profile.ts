"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";

export async function updateProfile(formData: FormData) {
  await assertAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  if (!name || !title || !bio) {
    throw new Error("Nom, titre et bio sont obligatoires.");
  }

  const data = {
    name,
    title,
    bio,
    valuesText: emptyToNull(String(formData.get("valuesText") ?? "")),
    workMethod: emptyToNull(String(formData.get("workMethod") ?? "")),
    photoUrl: emptyToNull(String(formData.get("photoUrl") ?? "")),
    email: emptyToNull(String(formData.get("email") ?? "")),
    linkedin: emptyToNull(String(formData.get("linkedin") ?? "")),
    github: emptyToNull(String(formData.get("github") ?? "")),
    behance: emptyToNull(String(formData.get("behance") ?? "")),
    dribbble: emptyToNull(String(formData.get("dribbble") ?? "")),
  };

  const existing = await prisma.profile.findFirst();
  if (existing) {
    await prisma.profile.update({ where: { id: existing.id }, data });
  } else {
    await prisma.profile.create({ data });
  }

  revalidatePath("/");
  revalidatePath("/", "layout");
  revalidatePath("/a-propos");
  revalidatePath("/contact");
  redirect(adminPathWithToast("/admin/profil", "Profil enregistré."));
}

function emptyToNull(s: string) {
  const t = s.trim();
  return t.length ? t : null;
}
