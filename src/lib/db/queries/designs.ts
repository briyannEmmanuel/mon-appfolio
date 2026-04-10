import { cache } from "react";
import { prisma } from "@/lib/db/client";

export const listPublishedDesigns = cache(async () => {
  return prisma.design.findMany({
    where: { published: true },
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
    include: { images: { orderBy: { order: "asc" }, take: 1 } },
  });
});

export const getDesignBySlug = cache(async (slug: string) => {
  return prisma.design.findFirst({
    where: { slug, published: true },
    include: { images: { orderBy: { order: "asc" } } },
  });
});
