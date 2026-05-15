import { pgTable, text, uuid, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const ticketsTable = pgTable("tickets", {
  id: uuid("id").primaryKey().defaultRandom(),
  journeyId: uuid("journey_id").notNull(),
  operatorId: uuid("operator_id").notNull(),
  seatNumber: text("seat_number"),
  passengerName: text("passenger_name").notNull(),
  passengerPhone: text("passenger_phone"),
  boardingPoint: text("boarding_point"),
  droppingPoint: text("dropping_point"),
  fare: decimal("fare", { precision: 10, scale: 2 }),
  qrToken: text("qr_token").notNull().unique(),
  qrExpiresAt: timestamp("qr_expires_at", { withTimezone: true }),
  status: text("status").notNull().default("active"),
  journeyPlayActivated: boolean("journey_play_activated").notNull().default(false),
  activatedAt: timestamp("activated_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertTicketSchema = createInsertSchema(ticketsTable).omit({ id: true, createdAt: true });
export type InsertTicket = z.infer<typeof insertTicketSchema>;
export type Ticket = typeof ticketsTable.$inferSelect;
