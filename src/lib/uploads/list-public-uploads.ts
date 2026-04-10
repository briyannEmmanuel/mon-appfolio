import { readdir, stat } from "node:fs/promises";
import path from "node:path";

export type PublicUploadFile = {
  name: string;
  url: string;
  size: number;
  updatedAt: Date;
};

export async function listPublicUploads(): Promise<PublicUploadFile[]> {
  const dir = path.join(process.cwd(), "public", "uploads");
  let names: string[] = [];
  try {
    names = await readdir(dir);
  } catch {
    return [];
  }

  const files = await Promise.all(
    names.map(async (name) => {
      const abs = path.join(dir, name);
      try {
        const s = await stat(abs);
        if (!s.isFile()) return null;
        return {
          name,
          url: `/uploads/${name}`,
          size: s.size,
          updatedAt: s.mtime,
        } satisfies PublicUploadFile;
      } catch {
        return null;
      }
    }),
  );

  return files
    .filter((f): f is PublicUploadFile => f !== null)
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
}
