import { cache } from "react";
import { prisma } from "@/lib/db/client";

export const listServices = cache(async () => {
  return prisma.service.findMany({ orderBy: { order: "asc" } });
});
