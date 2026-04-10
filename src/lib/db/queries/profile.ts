import { cache } from "react";
import { prisma } from "@/lib/db/client";

export const getProfile = cache(async () => {
  return prisma.profile.findFirst();
});

export const listSkills = cache(async () => {
  return prisma.skill.findMany({ orderBy: { order: "asc" } });
});
