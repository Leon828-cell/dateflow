import { and, eq, inArray } from "drizzle-orm";
import { getDb } from "../../../../db";
import { confirmedPlans, datePlans, options, participants, tasks, votes } from "../../../../db/schema";
import { requireParticipant } from "../../../../lib/dateflow-auth";
import { calculateMatchScores } from "../../../../lib/matching.mjs";

type Params = { params: Promise<{ id: string }> };
const voteValues = new Set(["like", "neutral", "dislike"]);

export async function GET(request: Request, { params }: Params) {
  const { id } = await params; const viewer = await requireParticipant(request, id);
  if (!viewer) return Response.json({ error: "无访问权限，请重新打开邀请链接" }, { status: 401 });
  const db = getDb(); const [plan] = await db.select().from(datePlans).where(eq(datePlans.id, id)).limit(1);
  if (!plan) return Response.json({ error: "约会不存在" }, { status: 404 });
  const people = await db.select({ id: participants.id, name: participants.guestName, role: participants.role }).from(participants).where(eq(participants.datePlanId, id));
  const choices = await db.select().from(options).where(eq(options.datePlanId, id));
  const choiceIds = choices.map((choice) => choice.id);
  const allVotes = choiceIds.length ? await db.select().from(votes).where(inArray(votes.optionId, choiceIds)) : [];
  const myVotes = allVotes.filter((vote) => vote.participantId === viewer.id);
  const everyoneFinished = people.length === 2 && choices.length > 0 && people.every((person) => choices.every((choice) => allVotes.some((vote) => vote.participantId === person.id && vote.optionId === choice.id)));
  const scores = everyoneFinished ? calculateMatchScores(choiceIds, allVotes, people.length) : [];
  const planTasks = await db.select().from(tasks).where(eq(tasks.datePlanId, id));
  const [confirmed] = await db.select().from(confirmedPlans).where(eq(confirmedPlans.datePlanId, id)).limit(1);
  return Response.json({ plan, viewer: { id: viewer.id, name: viewer.guestName, role: viewer.role }, participants: people, options: choices, myVotes, everyoneFinished, scores, tasks: planTasks, confirmed: confirmed ?? null });
}

export async function POST(request: Request, { params }: Params) {
  const { id } = await params; const viewer = await requireParticipant(request, id);
  if (!viewer) return Response.json({ error: "无访问权限" }, { status: 401 });
  const body = await request.json() as Record<string, unknown>; const action = String(body.action ?? ""); const db = getDb();
  try {
    if (action === "addOption") {
      const title = String(body.title ?? "").trim().slice(0, 80); if (!title) return Response.json({ error: "请填写方案名称" }, { status: 400 });
      await db.insert(options).values({ id: crypto.randomUUID(), datePlanId: id, title, venueName: String(body.venueName ?? "").trim().slice(0, 80), address: String(body.address ?? "").trim().slice(0, 160), activityType: String(body.activityType ?? "自定义").slice(0, 40), startTime: String(body.startTime ?? "").slice(0, 10), durationMinutes: Number(body.durationMinutes) || 120, pricePerPerson: Number(body.pricePerPerson) || 0, description: String(body.description ?? "").trim().slice(0, 300), mapUrl: String(body.mapUrl ?? "").trim().slice(0, 500), createdBy: viewer.id });
    } else if (action === "vote") {
      const optionId = String(body.optionId ?? ""); const value = String(body.value ?? "");
      if (!voteValues.has(value)) return Response.json({ error: "无效投票" }, { status: 400 });
      const [choice] = await db.select().from(options).where(and(eq(options.id, optionId), eq(options.datePlanId, id))).limit(1);
      if (!choice) return Response.json({ error: "方案不存在" }, { status: 404 });
      await db.insert(votes).values({ id: crypto.randomUUID(), optionId, participantId: viewer.id, value, comment: String(body.comment ?? "").slice(0, 160) }).onConflictDoUpdate({ target: [votes.optionId, votes.participantId], set: { value, comment: String(body.comment ?? "").slice(0, 160), updatedAt: new Date().toISOString() } });
      await db.update(datePlans).set({ status: "voting", updatedAt: new Date().toISOString() }).where(eq(datePlans.id, id));
    } else if (action === "addTask") {
      const title = String(body.title ?? "").trim().slice(0, 100); if (!title) return Response.json({ error: "请输入待办事项" }, { status: 400 });
      await db.insert(tasks).values({ id: crypto.randomUUID(), datePlanId: id, title, assigneeType: ["me", "partner", "both"].includes(String(body.assigneeType)) ? String(body.assigneeType) : "both" });
    } else if (action === "toggleTask") {
      const [task] = await db.select().from(tasks).where(and(eq(tasks.id, String(body.taskId)), eq(tasks.datePlanId, id))).limit(1);
      if (!task) return Response.json({ error: "待办不存在" }, { status: 404 });
      await db.update(tasks).set({ completed: !task.completed }).where(eq(tasks.id, task.id));
    } else if (action === "confirm") {
      const optionId = String(body.optionId ?? ""); const [choice] = await db.select().from(options).where(and(eq(options.id, optionId), eq(options.datePlanId, id))).limit(1);
      if (!choice) return Response.json({ error: "方案不存在" }, { status: 404 });
      await db.insert(confirmedPlans).values({ id: crypto.randomUUID(), datePlanId: id, optionId, meetingTime: String(body.meetingTime ?? choice.startTime), meetingPlace: String(body.meetingPlace ?? choice.venueName), itinerary: String(body.itinerary ?? choice.description), estimatedBudget: Number(body.estimatedBudget) || choice.pricePerPerson, notes: String(body.notes ?? "").slice(0, 300) }).onConflictDoUpdate({ target: confirmedPlans.datePlanId, set: { optionId, meetingTime: String(body.meetingTime ?? choice.startTime), meetingPlace: String(body.meetingPlace ?? choice.venueName), itinerary: String(body.itinerary ?? choice.description), estimatedBudget: Number(body.estimatedBudget) || choice.pricePerPerson, notes: String(body.notes ?? "").slice(0, 300), confirmedAt: new Date().toISOString() } });
      await db.update(datePlans).set({ status: "confirmed", updatedAt: new Date().toISOString() }).where(eq(datePlans.id, id));
    } else return Response.json({ error: "未知操作" }, { status: 400 });
    return Response.json({ ok: true });
  } catch { return Response.json({ error: "操作失败，请稍后重试" }, { status: 500 }); }
}
