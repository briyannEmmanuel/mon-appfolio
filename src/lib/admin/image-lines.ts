export type GalleryImage = {
  id: string;
  url: string;
  alt: string;
  caption: string;
};

export function parseImageLines(
  text: string,
  variant: "project" | "design",
): GalleryImage[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const parts = line.split("|").map((s) => s.trim());
      return {
        id: `img-${index}-${parts[0]?.slice(-8) ?? "x"}`,
        url: parts[0] ?? "",
        alt: parts[1] ?? "",
        caption: variant === "design" ? (parts[2] ?? "") : "",
      };
    })
    .filter((img) => img.url.length > 0);
}

export function serializeImageLines(images: GalleryImage[], variant: "project" | "design"): string {
  return images
    .map((img) => {
      const parts = [img.url.trim()];
      const alt = img.alt.trim();
      const caption = img.caption.trim();
      if (alt) parts.push(alt);
      if (variant === "design" && caption) parts.push(caption);
      return parts.join(" | ");
    })
    .filter(Boolean)
    .join("\n");
}

export function newGalleryImage(url: string, originalName?: string): GalleryImage {
  const stem = originalName?.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  return {
    id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    url,
    alt: stem ?? "",
    caption: "",
  };
}
