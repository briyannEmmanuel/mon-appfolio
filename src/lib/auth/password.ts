import { createHash, timingSafeEqual } from "node:crypto";

/** Comparaison résistante au timing via hash SHA-256 (même longueur de digest). */
export function safeComparePassword(input: string, expected: string): boolean {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return a.length === b.length && timingSafeEqual(a, b);
}
