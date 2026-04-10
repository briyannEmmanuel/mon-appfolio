import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  ALLOWED_IMAGE_MIME,
  ALLOWED_PDF_MIME,
  MAX_UPLOAD_BYTES,
} from "@/lib/constants";

const MIME_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
  "application/pdf": ".pdf",
};

export type UploadKind = "image" | "pdf";

export class UploadError extends Error {
  constructor(
    message: string,
    public code: "TOO_LARGE" | "BAD_TYPE" | "UNKNOWN",
  ) {
    super(message);
    this.name = "UploadError";
  }
}

export async function savePublicUpload(
  file: File,
  kind: UploadKind,
): Promise<{ url: string; size: number; mime: string }> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new UploadError(
      `Fichier trop volumineux (max ${MAX_UPLOAD_BYTES / (1024 * 1024)} Mo).`,
      "TOO_LARGE",
    );
  }

  const mime = file.type;
  const allowed =
    kind === "pdf"
      ? ([...ALLOWED_PDF_MIME] as string[])
      : ([...ALLOWED_IMAGE_MIME] as string[]);

  if (!allowed.includes(mime)) {
    throw new UploadError("Type de fichier non autorisé.", "BAD_TYPE");
  }

  const ext = MIME_EXT[mime];
  if (!ext) {
    throw new UploadError("Type MIME non pris en charge.", "UNKNOWN");
  }

  const id = randomUUID();
  const filename = `${id}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const buf = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, filename), buf);

  return { url: `/uploads/${filename}`, size: buf.length, mime };
}
