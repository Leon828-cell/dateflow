import { eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { datePlans, participants } from "../../../db/schema";
import { hashToken, makeCookie } from "../../../lib/dateflow-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { code?: string; name?: string };
    const code = (body.code ?? "").trim().toUpperCase(); const name = (body.name ?? "").trim().slice(0, 30);
    if (!code || !name) return Response.json({ error: "请输入邀请码和昵称" }, { status: 400 });
    const db = getDb(); const [plan] = await db.select().from(datePlans).where(eq(datePlans.inviteCode, code)).limit(1);
    if (!plan) return Response.json({ error: "邀请码不存在或已失效" }, { status: 404 });
    const existing = await db.select().from(participants).where(eq(participants.datePlanId, plan.id));
    if (existing.length >= 2) return Response.json({ error: "这个约会已经有两位参与者了" }, { status: 409 });
    if (existing.some((person) => person.guestName.toLowerCase() === name.toLowerCase())) return Response.json({ error: "请使用不同的昵称" }, { status: 409 });
    const token = `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", "");
    await db.insert(participants).values({ id: crypto.randomUUID(), datePlanId: plan.id, guestName: name, guestTokenHash: await hashToken(token), role: "guest" });
    return Response.json({ id: plan.id }, { headers: { "Set-Cookie": makeCookie(plan.id, token) } });
  } catch { return Response.json({ error: "加入失败，请稍后重试" }, { status: 500 }); }
}
