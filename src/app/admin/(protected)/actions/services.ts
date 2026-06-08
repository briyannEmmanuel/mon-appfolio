"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";

export async function createService(formData: FormData) {
  await assertAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!title || !description) {
    throw new Error("Titre et description obligatoires.");
  }
  const maxOrder = await prisma.service.aggregate({ _max: { order: true } });
  await prisma.service.create({
    data: {
      title,
      description,
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });
  revalidatePath("/services");
  revalidatePath("/");
  redirect(adminPathWithToast("/admin/services", "Service ajouté."));
}

export async function updateService(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const order = Number(formData.get("order") ?? 0) || 0;
  if (!id) throw new Error("ID manquant.");
  if (!title || !description) {
    throw new Error("Titre et description obligatoires.");
  }
  await prisma.service.update({
    where: { id },
    data: { title, description, order },
  });
  revalidatePath("/services");
  revalidatePath("/");
  redirect(adminPathWithToast("/admin/services", "Service enregistré."));
}

export async function deleteService(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");
  await prisma.service.delete({ where: { id } });
  revalidatePath("/services");
  revalidatePath("/");
  redirect(adminPathWithToast("/admin/services", "Service supprimé."));
}
