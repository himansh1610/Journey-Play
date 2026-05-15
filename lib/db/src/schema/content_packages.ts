import { pgTable, text, uuid, boolean, integer, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const contentPackagesTable = pgTable("content_packages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  language: text("language"),
  category: text("category").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  durationMinutes: integer("duration_minutes"),
  isFree: boolean("is_free").notNull().default(false),
  pricePerJourney: decimal("price_per_journey", { precision: 8, scale: 2 }).notNull().default("0"),
  ottPartner: text("ott_partner"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertContentPackageSchema = createInsertSchema(contentPackagesTable).omit({ id: true, createdAt: true });
export type InsertContentPackage = z.infer<typeof insertContentPackageSchema>;
export type ContentPackage = typeof contentPackagesTable.$inferSelect;
