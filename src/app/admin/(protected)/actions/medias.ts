"use server";

import { unlink } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/auth/admin-guard";

export async function deleteMediaFile(formData: FormData) {
  await assertAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("Nom de fichier manquant.");
  if (name.includes("/") || name.includes("\\") || name.includes("..")) {
    throw new Error("Nom de fichier invalide.");
  }

  const abs = path.join(process.cwd(), "public", "uploads", name);
  try {
    await unlink(abs);
  } catch {
    // Déjà supprimé / absent: on continue pour garder l'UI cohérente.
  }
  revalidatePath("/admin/medias");
}
