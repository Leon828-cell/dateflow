import { getDb } from "../../../db";
import { datePlans, participants } from "../../../db/schema";
import { hashToken, makeCookie } from "../../../lib/dateflow-auth";

const types = new Set(["吃饭", "看电影", "户外活动", "咖啡聊天", "展览或博物馆", "短途旅行", "自定义"]);

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const title = String(body.title ?? "").trim().slice(0, 80);
    const city = String(body.city ?? "").trim().slice(0, 40);
    const date = String(body.date ?? "").trim();
    const ownerName = String(body.ownerName ?? "").trim().slice(0, 30);
    const dateType = String(body.dateType ?? "自定义");
    if (!title || !city || !date || !ownerName || !types.has(dateType)) return Response.json({ error: "请完整填写必填项" }, { status: 400 });

    const id = crypto.randomUUID(); const participantId = crypto.randomUUID();
    const token = `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", "");
    const inviteCode = crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase();
    const db = getDb();
    await db.batch([
      db.insert(datePlans).values({ id, title, city, date, dateType, budgetMin: Number(body.budgetMin) || 0, budgetMax: Number(body.budgetMax) || 0, notes: String(body.notes ?? "").trim().slice(0, 500), inviteCode }),
      db.insert(participants).values({ id: participantId, datePlanId: id, guestName: ownerName, guestTokenHash: await hashToken(token), role: "owner" }),
    ]);
    return Response.json({ id, inviteCode }, { status: 201, headers: { "Set-Cookie": makeCookie(id, token) } });
  } catch { return Response.json({ error: "创建失败，请稍后重试" }, { status: 500 }); }
}
