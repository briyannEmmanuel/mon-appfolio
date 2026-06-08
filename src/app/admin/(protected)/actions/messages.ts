"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";

export async function setMessageReadState(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const read = formData.get("read") === "true";
  if (!id) throw new Error("ID manquant.");
  await prisma.contactMessage.update({
    where: { id },
    data: { read },
  });
  revalidatePath("/admin/messages");
  redirect(adminPathWithToast("/admin/messages", read ? "Message marqué comme lu." : "Message marqué comme non lu."));
}

export async function deleteMessage(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
  redirect(adminPathWithToast("/admin/messages", "Message supprimé."));
}
