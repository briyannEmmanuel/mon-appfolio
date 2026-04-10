import { cache } from "react";
import { prisma } from "@/lib/db/client";

export const getStaticPage = cache(async (slug: string) => {
  return prisma.staticPage.findUnique({ where: { slug } });
});
