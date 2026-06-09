"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";

async function upsertActiveCv(fileUrl: string, fileName: string, version: string) {
  await prisma.$transaction([
    prisma.cvFile.updateMany({ data: { isActive: false } }),
    prisma.cvFile.create({
      data: {
        fileUrl,
        fileName,
        version: version || null,
        isActive: true,
      },
    }),
  ]);

  revalidatePath("/cv");
  revalidatePath("/");
  revalidatePath("/admin/cv");
}

export async function persistActiveCv(formData: FormData) {
  await assertAdmin();

  const fileUrl = String(formData.get("fileUrl") ?? "").trim();
  const fileName = String(formData.get("fileName") ?? "").trim();
  const version = String(formData.get("version") ?? "").trim();

  if (!fileUrl || !fileName) {
    throw new Error("URL du fichier et nom de téléchargement obligatoires.");
  }

  await upsertActiveCv(fileUrl, fileName, version);
  return { ok: true as const };
}

export async function setActiveCv(formData: FormData) {
  await persistActiveCv(formData);
  redirect(adminPathWithToast("/admin/cv", "CV actif mis à jour."));
}

export async function setActiveCvById(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");

  await prisma.$transaction([
    prisma.cvFile.updateMany({ data: { isActive: false } }),
    prisma.cvFile.update({ where: { id }, data: { isActive: true } }),
  ]);

  revalidatePath("/cv");
  revalidatePath("/");
  revalidatePath("/admin/cv");
  redirect(adminPathWithToast("/admin/cv", "Version activée."));
}

export async function deleteCvFile(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");
  await prisma.cvFile.delete({ where: { id } });
  revalidatePath("/cv");
  revalidatePath("/");
  revalidatePath("/admin/cv");
  redirect(adminPathWithToast("/admin/cv", "Fichier CV supprimé."));
}
