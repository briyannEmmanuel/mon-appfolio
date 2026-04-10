import { cache } from "react";
import { prisma } from "@/lib/db/client";

export const listPublishedProjects = cache(async (category?: string) => {
  return prisma.project.findMany({
    where: {
      published: true,
      ...(category ? { category } : {}),
    },
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
    include: { images: { orderBy: { order: "asc" } } },
  });
});

export const listProjectCategories = cache(async () => {
  const rows = await prisma.project.findMany({
    where: { published: true },
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });
  return rows.map((r) => r.category);
});

export const getProjectBySlug = cache(async (slug: string) => {
  return prisma.project.findFirst({
    where: { slug, published: true },
    include: { images: { orderBy: { order: "asc" } } },
  });
});
