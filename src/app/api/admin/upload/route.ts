import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionValue } from "@/lib/auth/admin-session";
import { savePublicUpload, UploadError } from "@/lib/uploads/save-public-upload";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const jar = await cookies();
  const ok = await verifyAdminSessionValue(jar.get(ADMIN_SESSION_COOKIE)?.value);
  if (!ok) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
  }

  const kindRaw = formData.get("kind");
  const kind = kindRaw === "pdf" ? "pdf" : "image";

  try {
    const result = await savePublicUpload(file, kind);
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof UploadError) {
      const status = e.code === "TOO_LARGE" ? 413 : 415;
      return NextResponse.json({ error: e.message }, { status });
    }
    return NextResponse.json({ error: "Échec de l’enregistrement." }, { status: 500 });
  }
}
