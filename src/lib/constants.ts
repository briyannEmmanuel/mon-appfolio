/** Taille max upload admin (octets) — cahier des charges : 20 Mo */
export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

export const ALLOWED_IMAGE_MIME = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
] as const;

export const ALLOWED_PDF_MIME = ["application/pdf"] as const;
