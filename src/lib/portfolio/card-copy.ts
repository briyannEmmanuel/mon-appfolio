import type { Design, DesignImage, Project, ProjectImage } from "@prisma/client";
import type { Dictionary } from "@/i18n/dictionaries";

export type PortfolioCardLabels = Pick<Dictionary["cards"], "noImage" | "role" | "stack" | "tags">;

export function pickPortfolioCardLabels(cards: Dictionary["cards"]): PortfolioCardLabels {
  return {
    noImage: cards.noImage,
    role: cards.role,
    stack: cards.stack,
    tags: cards.tags,
  };
}

export function projectCoverAlt(
  project: Project & { images: ProjectImage[] },
  cards: Dictionary["cards"],
): string {
  const cover = project.images[0];
  return cover?.alt?.trim() || cards.projectPreviewAlt(project.title);
}

export function designThumbAlt(
  design: Design & { images: DesignImage[] },
  cards: Dictionary["cards"],
): string {
  const thumb = design.images[0];
  return thumb?.alt?.trim() || cards.designPreviewAlt(design.title);
}
