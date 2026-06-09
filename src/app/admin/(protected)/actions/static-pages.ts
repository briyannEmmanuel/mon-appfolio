"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";

const LEGAL_SLUGS = ["mentions-legales", "confidentialite"] as const;

export async function updateStaticPage(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug") ?? "").trim();
  const bodyFr = String(formData.get("bodyFr") ?? "");
  const bodyEn = String(formData.get("bodyEn") ?? "");
  if (!LEGAL_SLUGS.includes(slug as (typeof LEGAL_SLUGS)[number])) {
    throw new Error("Slug non autorisé.");
  }
  await prisma.staticPage.upsert({
    where: { slug },
    create: { slug, bodyFr, bodyEn },
    update: { bodyFr, bodyEn },
  });
  revalidatePath(slug === "mentions-legales" ? "/mentions-legales" : "/confidentialite");
  redirect(adminPathWithToast(`/admin/pages-legales?page=${slug}`, "Page enregistrée."));
}
