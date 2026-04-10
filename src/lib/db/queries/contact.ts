import { prisma } from "@/lib/db/client";

export async function listContactMessages(options?: { take?: number; skip?: number }) {
  return prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: options?.take,
    skip: options?.skip,
  });
}
