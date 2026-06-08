"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";
import { slugify, uniqueSlug } from "@/lib/slug";

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseImageLines(text: string): { url: string; alt: string | null; caption: string | null }[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((s) => s.trim());
      const url = parts[0] ?? "";
      const alt = parts[1] || null;
      const caption = parts[2] || null;
      return { url, alt, caption };
    })
    .filter((x) => x.url.length > 0);
}

export async function createDesign(formData: FormData) {
  await assertAdmin();

  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Titre obligatoire.");

  const slugInput = String(formData.get("slug") ?? "").trim();
  const existingSlugs = new Set(
    (await prisma.design.findMany({ select: { slug: true } })).map((d) => d.slug),
  );
  const slug = uniqueSlug(slugInput || title, existingSlugs);

  const tags = parseTags(String(formData.get("tags") ?? ""));
  const images = parseImageLines(String(formData.get("imageLines") ?? ""));

  await prisma.design.create({
    data: {
      slug,
      title,
      description: emptyToNull(String(formData.get("description") ?? "")),
      tags: tags.length > 0 ? tags : Prisma.JsonNull,
      published: formData.get("published") === "on",
      order: Number(formData.get("order") ?? 0) || 0,
      images: {
        create: images.map((img, order) => ({
          url: img.url,
          alt: img.alt,
          caption: img.caption,
          order,
        })),
      },
    },
  });

  revalidatePath("/designs");
  revalidatePath("/");
  revalidatePath("/admin/designs");
  redirect(adminPathWithToast("/admin/designs", "Design créé."));
}

export async function updateDesign(formData: FormData) {
  await assertAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");

  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Titre obligatoire.");

  let slug = String(formData.get("slug") ?? "").trim();
  if (!slug) slug = slugify(title);

  const conflict = await prisma.design.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const tags = parseTags(String(formData.get("tags") ?? ""));
  const images = parseImageLines(String(formData.get("imageLines") ?? ""));

  await prisma.$transaction([
    prisma.designImage.deleteMany({ where: { designId: id } }),
    prisma.design.update({
      where: { id },
      data: {
        slug,
        title,
        description: emptyToNull(String(formData.get("description") ?? "")),
        tags: tags.length > 0 ? tags : Prisma.JsonNull,
        published: formData.get("published") === "on",
        order: Number(formData.get("order") ?? 0) || 0,
      },
    }),
  ]);

  if (images.length > 0) {
    await prisma.designImage.createMany({
      data: images.map((img, order) => ({
        designId: id,
        url: img.url,
        alt: img.alt,
        caption: img.caption,
        order,
      })),
    });
  }

  revalidatePath("/designs");
  revalidatePath(`/designs/${slug}`);
  revalidatePath("/");
  revalidatePath("/admin/designs");
  redirect(adminPathWithToast("/admin/designs", "Design mis à jour."));
}

export async function deleteDesign(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");
  await prisma.design.delete({ where: { id } });
  revalidatePath("/designs");
  revalidatePath("/");
  revalidatePath("/admin/designs");
  redirect(adminPathWithToast("/admin/designs", "Design supprimé."));
}

function emptyToNull(s: string) {
  const t = s.trim();
  return t.length ? t : null;
}
