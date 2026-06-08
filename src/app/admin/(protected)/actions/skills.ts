"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";

const ALLOWED_CATEGORIES = ["tech", "design", "other"] as const;

function normalizeCategory(raw: string): string {
  const c = raw.trim().toLowerCase();
  if (ALLOWED_CATEGORIES.includes(c as (typeof ALLOWED_CATEGORIES)[number])) return c;
  return "other";
}

export async function createSkill(formData: FormData) {
  await assertAdmin();
  const label = String(formData.get("label") ?? "").trim();
  const category = normalizeCategory(String(formData.get("category") ?? "tech"));
  if (!label) throw new Error("Libellé obligatoire.");
  const maxOrder = await prisma.skill.aggregate({ _max: { order: true } });
  await prisma.skill.create({
    data: {
      label,
      category,
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });
  revalidatePath("/a-propos");
  revalidatePath("/");
  redirect(adminPathWithToast("/admin/competences", "Compétence ajoutée."));
}

export async function updateSkill(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const label = String(formData.get("label") ?? "").trim();
  const category = normalizeCategory(String(formData.get("category") ?? "tech"));
  const order = Number(formData.get("order") ?? 0) || 0;
  if (!id) throw new Error("ID manquant.");
  if (!label) throw new Error("Libellé obligatoire.");
  await prisma.skill.update({
    where: { id },
    data: { label, category, order },
  });
  revalidatePath("/a-propos");
  revalidatePath("/");
  redirect(adminPathWithToast("/admin/competences", "Compétence enregistrée."));
}

export async function deleteSkill(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/a-propos");
  revalidatePath("/");
  redirect(adminPathWithToast("/admin/competences", "Compétence supprimée."));
}
