import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getActiveCv } from "@/lib/db/queries/cv";

export async function GET() {
  const cv = await getActiveCv();
  if (!cv) {
    return NextResponse.json({ error: "Aucun CV disponible." }, { status: 404 });
  }

  const { fileUrl, fileName } = cv;

  if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
    try {
      const res = await fetch(fileUrl);
      if (!res.ok) {
        return NextResponse.json({ error: "Fichier introuvable." }, { status: 502 });
      }
      const buf = Buffer.from(await res.arrayBuffer());
      return new NextResponse(buf, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${encodeFilename(fileName)}"`,
        },
      });
    } catch {
      return NextResponse.json({ error: "Téléchargement impossible." }, { status: 502 });
    }
  }

  const relative = fileUrl.startsWith("/") ? fileUrl.slice(1) : fileUrl;
  const abs = path.join(process.cwd(), "public", relative);
  try {
    const buf = await readFile(abs);
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${encodeFilename(fileName)}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Fichier introuvable sur le serveur." }, { status: 404 });
  }
}

function encodeFilename(name: string) {
  const safe = name.replace(/[^\w.\-àâäéèêëïîôùûüçÀÂÄÉÈÊËÏÎÔÙÛÜÇ ]+/g, "_").trim() || "cv.pdf";
  return safe;
}
