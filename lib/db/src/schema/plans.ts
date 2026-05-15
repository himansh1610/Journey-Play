import { pgTable, text, uuid, boolean, integer, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const plansTable = pgTable("plans", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  priceMonthly: decimal("price_monthly", { precision: 10, scale: 2 }),
  maxRoutes: integer("max_routes"),
  maxJourneysPerMonth: integer("max_journeys_per_month"),
  analyticsAccess: boolean("analytics_access").notNull().default(false),
  customBranding: boolean("custom_branding").notNull().default(false),
  prioritySupport: boolean("priority_support").notNull().default(false),
  apiAccess: boolean("api_access").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPlanSchema = createInsertSchema(plansTable).omit({ id: true, createdAt: true });
export type InsertPlan = z.infer<typeof insertPlanSchema>;
export type Plan = typeof plansTable.$inferSelect;
