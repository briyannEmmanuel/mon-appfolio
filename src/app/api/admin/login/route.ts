import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, signAdminSessionValue } from "@/lib/auth/admin-session";
import { safeComparePassword } from "@/lib/auth/password";
import { getAdminLoginFromEnv, getAdminPasswordFromEnv } from "@/lib/env/admin";

export async function POST(request: Request) {
  const expectedLogin = getAdminLoginFromEnv();
  const expectedPassword = getAdminPasswordFromEnv();
  if (!expectedPassword) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD non configuré sur le serveur." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const o = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const login = String(o.login ?? "");
  const password = String(o.password ?? "");

  const loginOk = safeComparePassword(login, expectedLogin);
  const passwordOk = safeComparePassword(password, expectedPassword);
  if (!loginOk || !passwordOk) {
    return NextResponse.json({ error: "Identifiant ou mot de passe incorrect." }, { status: 401 });
  }

  const token = await signAdminSessionValue();
  if (!token) {
    return NextResponse.json(
      { error: "ADMIN_SESSION_SECRET manquant ou trop court (min. 16 caractères)." },
      { status: 503 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return res;
}
