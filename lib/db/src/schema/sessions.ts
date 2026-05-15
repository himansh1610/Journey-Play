import { pgTable, text, uuid, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const journeySessionsTable = pgTable("journey_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  ticketId: uuid("ticket_id"),
  operatorId: uuid("operator_id"),
  journeyId: uuid("journey_id"),
  freeMinutesUsed: integer("free_minutes_used").notNull().default(0),
  freeMinutesTotal: integer("free_minutes_total").notNull().default(30),
  paidMinutesPurchased: integer("paid_minutes_purchased").notNull().default(0),
  totalMinutesWatched: integer("total_minutes_watched").notNull().default(0),
  deviceType: text("device_type"),
  bandwidthMode: text("bandwidth_mode"),
  passengerName: text("passenger_name"),
  seat: text("seat"),
  route: text("route"),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  endedAt: timestamp("ended_at", { withTimezone: true }),
});

export const insertJourneySessionSchema = createInsertSchema(journeySessionsTable).omit({ id: true, startedAt: true });
export type InsertJourneySession = z.infer<typeof insertJourneySessionSchema>;
export type JourneySession = typeof journeySessionsTable.$inferSelect;
