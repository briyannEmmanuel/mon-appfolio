"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { assertAdmin } from "@/lib/auth/admin-guard";
import { adminPathWithToast } from "@/lib/admin/toast";
import { slugify, uniqueSlug } from "@/lib/slug";

function parseStack(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseImageLines(text: string): { url: string; alt: string | null }[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [url, alt] = line.split("|").map((s) => s.trim());
      return { url, alt: alt || null };
    })
    .filter((x) => x.url.length > 0);
}

export async function createProject(formData: FormData) {
  await assertAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  if (!title || !description || !category) {
    throw new Error("Titre, description et catégorie sont obligatoires.");
  }

  const slugInput = String(formData.get("slug") ?? "").trim();
  const existingSlugs = new Set(
    (await prisma.project.findMany({ select: { slug: true } })).map((p) => p.slug),
  );
  const slug = uniqueSlug(slugInput || title, existingSlugs);

  const stack = parseStack(String(formData.get("stack") ?? ""));
  const images = parseImageLines(String(formData.get("imageLines") ?? ""));

  await prisma.project.create({
    data: {
      slug,
      title,
      description,
      category,
      stack,
      role: emptyToNull(String(formData.get("role") ?? "")),
      results: emptyToNull(String(formData.get("results") ?? "")),
      demoUrl: emptyToNull(String(formData.get("demoUrl") ?? "")),
      repoUrl: emptyToNull(String(formData.get("repoUrl") ?? "")),
      caseStudyUrl: emptyToNull(String(formData.get("caseStudyUrl") ?? "")),
      published: formData.get("published") === "on",
      order: Number(formData.get("order") ?? 0) || 0,
      images: {
        create: images.map((img, order) => ({
          url: img.url,
          alt: img.alt,
          order,
        })),
      },
    },
  });

  revalidatePath("/projets");
  revalidatePath("/");
  revalidatePath("/admin/projets");
  redirect(adminPathWithToast("/admin/projets", "Projet créé."));
}

export async function updateProject(formData: FormData) {
  await assertAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  if (!title || !description || !category) {
    throw new Error("Titre, description et catégorie sont obligatoires.");
  }

  let slug = String(formData.get("slug") ?? "").trim();
  if (!slug) slug = slugify(title);

  const conflict = await prisma.project.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const stack = parseStack(String(formData.get("stack") ?? ""));
  const images = parseImageLines(String(formData.get("imageLines") ?? ""));

  await prisma.$transaction(async (tx) => {
    await tx.projectImage.deleteMany({ where: { projectId: id } });
    await tx.project.update({
      where: { id },
      data: {
        slug,
        title,
        description,
        category,
        stack,
        role: emptyToNull(String(formData.get("role") ?? "")),
        results: emptyToNull(String(formData.get("results") ?? "")),
        demoUrl: emptyToNull(String(formData.get("demoUrl") ?? "")),
        repoUrl: emptyToNull(String(formData.get("repoUrl") ?? "")),
        caseStudyUrl: emptyToNull(String(formData.get("caseStudyUrl") ?? "")),
        published: formData.get("published") === "on",
        order: Number(formData.get("order") ?? 0) || 0,
      },
    });
    if (images.length > 0) {
      await tx.projectImage.createMany({
        data: images.map((img, order) => ({
          projectId: id,
          url: img.url,
          alt: img.alt,
          order,
        })),
      });
    }
  });

  revalidatePath("/projets");
  revalidatePath(`/projets/${slug}`);
  revalidatePath("/");
  revalidatePath("/admin/projets");
  redirect(adminPathWithToast("/admin/projets", "Projet mis à jour."));
}

export async function deleteProject(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID manquant.");
  await prisma.project.delete({ where: { id } });
  revalidatePath("/projets");
  revalidatePath("/");
  revalidatePath("/admin/projets");
  redirect(adminPathWithToast("/admin/projets", "Projet supprimé."));
}

function emptyToNull(s: string) {
  const t = s.trim();
  return t.length ? t : null;
}
