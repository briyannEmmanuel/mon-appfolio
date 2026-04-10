import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors;
    const msg = Object.values(first).flat()[0] ?? "Données invalides.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  if (parsed.data.hp_notes?.trim()) {
    return NextResponse.json({ ok: true });
  }

  try {
    await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
      },
    });
    revalidatePath("/admin/messages");
  } catch {
    return NextResponse.json(
      { error: "Impossible d’enregistrer le message. Vérifiez la base de données." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
