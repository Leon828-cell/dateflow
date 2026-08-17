import { and, eq } from "drizzle-orm";
import { getDb } from "../db";
import { participants } from "../db/schema";

export function tokenCookie(planId: string) { return `df_${planId.replaceAll("-", "")}`; }

export async function hashToken(token: string) {
  const bytes = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function readCookie(request: Request, name: string) {
  const cookies = request.headers.get("cookie") ?? "";
  const item = cookies.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : "";
}

export function makeCookie(planId: string, token: string) {
  return `${tokenCookie(planId)}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=2592000`;
}

export async function requireParticipant(request: Request, planId: string) {
  const token = readCookie(request, tokenCookie(planId));
  if (!token) return null;
  const hash = await hashToken(token);
  const [participant] = await getDb().select().from(participants)
    .where(and(eq(participants.datePlanId, planId), eq(participants.guestTokenHash, hash))).limit(1);
  return participant ?? null;
}
