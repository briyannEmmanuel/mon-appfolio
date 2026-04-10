import { cookies } from "next/headers";
import { getAdminSessionSecretFromEnv } from "@/lib/env/admin";
import { signAdminToken, verifyAdminToken } from "@/lib/auth/admin-token";

export const ADMIN_SESSION_COOKIE = "admin_session";

function getSecret(): string | null {
  return getAdminSessionSecretFromEnv() ?? null;
}

export async function signAdminSessionValue(): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;
  return signAdminToken(secret);
}

export async function verifyAdminSessionValue(token: string | undefined | null): Promise<boolean> {
  const secret = getSecret();
  if (!secret) return false;
  if (!token) return false;
  return verifyAdminToken(token, secret);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  return verifyAdminSessionValue(jar.get(ADMIN_SESSION_COOKIE)?.value);
}
