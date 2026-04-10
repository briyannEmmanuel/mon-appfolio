import { cache } from "react";
import { prisma } from "@/lib/db/client";

export const getActiveCv = cache(async () => {
  return prisma.cvFile.findFirst({
    where: { isActive: true },
    orderBy: { updatedAt: "desc" },
  });
});
