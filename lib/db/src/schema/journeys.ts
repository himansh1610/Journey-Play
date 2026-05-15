import { pgTable, text, uuid, boolean, integer, timestamp, date, time } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const journeysTable = pgTable("journeys", {
  id: uuid("id").primaryKey().defaultRandom(),
  routeId: uuid("route_id").notNull(),
  operatorId: uuid("operator_id").notNull(),
  journeyDate: date("journey_date").notNull(),
  departureTime: text("departure_time").notNull(),
  arrivalTime: text("arrival_time").notNull(),
  vehicleNumber: text("vehicle_number"),
  seatCapacity: integer("seat_capacity"),
  bookedSeats: integer("booked_seats").notNull().default(0),
  status: text("status").notNull().default("scheduled"),
  qrScanCount: integer("qr_scan_count").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertJourneySchema = createInsertSchema(journeysTable).omit({ id: true, createdAt: true });
export type InsertJourney = z.infer<typeof insertJourneySchema>;
export type Journey = typeof journeysTable.$inferSelect;
