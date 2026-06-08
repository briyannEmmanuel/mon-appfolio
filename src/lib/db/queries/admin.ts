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

export async function getAdminDashboardStats() {
  const [
    projects,
    projectDrafts,
    designs,
    designDrafts,
    messages,
    unreadMessages,
    services,
    skills,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { published: false } }),
    prisma.design.count(),
    prisma.design.count({ where: { published: false } }),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.service.count(),
    prisma.skill.count(),
  ]);

  return {
    projects,
    projectDrafts,
    designs,
    designDrafts,
    messages,
    unreadMessages,
    services,
    skills,
  };
}

export async function getAdminUnreadMessageCount() {
  return prisma.contactMessage.count({ where: { read: false } });
}

export type AdminActivityItem =
  | {
      kind: "project";
      id: string;
      title: string;
      date: Date;
      published: boolean;
      href: string;
    }
  | {
      kind: "design";
      id: string;
      title: string;
      date: Date;
      published: boolean;
      href: string;
    }
  | {
      kind: "message";
      id: string;
      title: string;
      date: Date;
      read: boolean;
      href: string;
    };

export async function getAdminRecentActivity(limit = 6) {
  const [recentProjects, recentDesigns, recentMessages] = await Promise.all([
    prisma.project.findMany({
      take: 4,
      orderBy: { updatedAt: "desc" },
      select: { id: true, title: true, updatedAt: true, published: true },
    }),
    prisma.design.findMany({
      take: 4,
      orderBy: { updatedAt: "desc" },
      select: { id: true, title: true, updatedAt: true, published: true },
    }),
    prisma.contactMessage.findMany({
      take: 4,
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, subject: true, createdAt: true, read: true },
    }),
  ]);

  const items: AdminActivityItem[] = [
    ...recentProjects.map((p) => ({
      kind: "project" as const,
      id: p.id,
      title: p.title,
      date: p.updatedAt,
      published: p.published,
      href: `/admin/projets/${p.id}/edition`,
    })),
    ...recentDesigns.map((d) => ({
      kind: "design" as const,
      id: d.id,
      title: d.title,
      date: d.updatedAt,
      published: d.published,
      href: `/admin/designs/${d.id}/edition`,
    })),
    ...recentMessages.map((m) => ({
      kind: "message" as const,
      id: m.id,
      title: `${m.name} — ${m.subject}`,
      date: m.createdAt,
      read: m.read,
      href: "/admin/messages",
    })),
  ];

  return items.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, limit);
}
