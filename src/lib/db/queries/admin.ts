import { prisma } from "@/lib/db/client";

export async function listProjectsAdmin() {
  return prisma.project.findMany({
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
    include: { images: { orderBy: { order: "asc" } } },
  });
}

export async function getProjectAdmin(id: string) {
  return prisma.project.findUnique({
    where: { id },
    include: { images: { orderBy: { order: "asc" } } },
  });
}

export async function listDesignsAdmin() {
  return prisma.design.findMany({
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
    include: { images: { orderBy: { order: "asc" } } },
  });
}

export async function getDesignAdmin(id: string) {
  return prisma.design.findUnique({
    where: { id },
    include: { images: { orderBy: { order: "asc" } } },
  });
}

export async function listMessagesAdmin() {
  return prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function listServicesAdmin() {
  return prisma.service.findMany({ orderBy: { order: "asc" } });
}

export async function listSkillsAdmin() {
  return prisma.skill.findMany({ orderBy: { order: "asc" } });
}

export async function listStaticPagesAdmin() {
  return prisma.staticPage.findMany({ orderBy: { slug: "asc" } });
}

export async function getActiveCvAdmin() {
  return prisma.cvFile.findFirst({
    where: { isActive: true },
    orderBy: { updatedAt: "desc" },
  });
}

export async function listCvFilesAdmin() {
  return prisma.cvFile.findMany({
    orderBy: [{ isActive: "desc" }, { updatedAt: "desc" }],
  });
}
