import { sql } from "drizzle-orm";
import { integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const datePlans = sqliteTable("date_plans", {
  id: text("id").primaryKey(),
  title: text("title").notNull(), city: text("city").notNull(), date: text("date").notNull(),
  dateType: text("date_type").notNull(), budgetMin: integer("budget_min").notNull().default(0),
  budgetMax: integer("budget_max").notNull().default(0), notes: text("notes").notNull().default(""),
  inviteCode: text("invite_code").notNull(), status: text("status").notNull().default("planning"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("date_plans_invite_code_unique").on(table.inviteCode)]);

export const participants = sqliteTable("participants", {
  id: text("id").primaryKey(), datePlanId: text("date_plan_id").notNull().references(() => datePlans.id, { onDelete: "cascade" }),
  guestName: text("guest_name").notNull(), guestTokenHash: text("guest_token_hash").notNull(),
  role: text("role").notNull().default("guest"), joinedAt: text("joined_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("participants_plan_name_unique").on(table.datePlanId, table.guestName)]);

export const options = sqliteTable("options", {
  id: text("id").primaryKey(), datePlanId: text("date_plan_id").notNull().references(() => datePlans.id, { onDelete: "cascade" }),
  title: text("title").notNull(), venueName: text("venue_name").notNull().default(""), address: text("address").notNull().default(""),
  activityType: text("activity_type").notNull(), startTime: text("start_time").notNull().default(""),
  durationMinutes: integer("duration_minutes").notNull().default(120), pricePerPerson: integer("price_per_person").notNull().default(0),
  description: text("description").notNull().default(""), mapUrl: text("map_url").notNull().default(""),
  createdBy: text("created_by").notNull().references(() => participants.id), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const votes = sqliteTable("votes", {
  id: text("id").primaryKey(), optionId: text("option_id").notNull().references(() => options.id, { onDelete: "cascade" }),
  participantId: text("participant_id").notNull().references(() => participants.id, { onDelete: "cascade" }),
  value: text("value").notNull(), comment: text("comment").notNull().default(""),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`), updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("votes_option_participant_unique").on(table.optionId, table.participantId)]);

export const tasks = sqliteTable("tasks", {
  id: text("id").primaryKey(), datePlanId: text("date_plan_id").notNull().references(() => datePlans.id, { onDelete: "cascade" }),
  title: text("title").notNull(), assigneeType: text("assignee_type").notNull().default("both"),
  completed: integer("completed", { mode: "boolean" }).notNull().default(false), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const confirmedPlans = sqliteTable("confirmed_plans", {
  id: text("id").primaryKey(), datePlanId: text("date_plan_id").notNull().references(() => datePlans.id, { onDelete: "cascade" }),
  optionId: text("option_id").notNull().references(() => options.id), meetingTime: text("meeting_time").notNull().default(""),
  meetingPlace: text("meeting_place").notNull().default(""), itinerary: text("itinerary").notNull().default(""),
  estimatedBudget: real("estimated_budget").notNull().default(0), notes: text("notes").notNull().default(""),
  confirmedAt: text("confirmed_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("confirmed_plans_plan_unique").on(table.datePlanId)]);
