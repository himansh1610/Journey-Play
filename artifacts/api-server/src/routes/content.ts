import { Router } from "express";
import { db, contentPackagesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateContentPackageBody,
  UpdateContentPackageBody,
  ListContentPackagesQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/content-packages", async (req, res): Promise<void> => {
  const query = ListContentPackagesQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.category) filters.push(eq(contentPackagesTable.category, query.data.category));
    if (query.data.language) filters.push(eq(contentPackagesTable.language, query.data.language));
    if (query.data.is_free !== undefined) filters.push(eq(contentPackagesTable.isFree, query.data.is_free));
    if (query.data.is_active !== undefined) filters.push(eq(contentPackagesTable.isActive, query.data.is_active));
  }
  const rows = await db.select().from(contentPackagesTable).where(filters.length ? and(...filters) : undefined);
  res.json(rows.map(mapContent));
});

router.post("/content-packages", async (req, res): Promise<void> => {
  const parsed = CreateContentPackageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [row] = await db.insert(contentPackagesTable).values({
    name: d.name,
    description: d.description,
    language: d.language,
    category: d.category,
    thumbnailUrl: d.thumbnail_url,
    durationMinutes: d.duration_minutes,
    isFree: d.is_free ?? false,
    pricePerJourney: (d.price_per_journey ?? 0).toString(),
    ottPartner: d.ott_partner,
  }).returning();
  res.status(201).json(mapContent(row));
});

router.get("/content-packages/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(contentPackagesTable).where(eq(contentPackagesTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapContent(row));
});

router.patch("/content-packages/:id", async (req, res): Promise<void> => {
  const parsed = UpdateContentPackageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const updates: Record<string, unknown> = {};
  if (d.name !== undefined) updates.name = d.name;
  if (d.description !== undefined) updates.description = d.description;
  if (d.language !== undefined) updates.language = d.language;
  if (d.category !== undefined) updates.category = d.category;
  if (d.thumbnail_url !== undefined) updates.thumbnailUrl = d.thumbnail_url;
  if (d.duration_minutes !== undefined) updates.durationMinutes = d.duration_minutes;
  if (d.is_free !== undefined) updates.isFree = d.is_free;
  if (d.price_per_journey !== undefined) updates.pricePerJourney = d.price_per_journey.toString();
  if (d.ott_partner !== undefined) updates.ottPartner = d.ott_partner;
  if (d.is_active !== undefined) updates.isActive = d.is_active;
  const [row] = await db.update(contentPackagesTable).set(updates).where(eq(contentPackagesTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapContent(row));
});

router.delete("/content-packages/:id", async (req, res): Promise<void> => {
  await db.delete(contentPackagesTable).where(eq(contentPackagesTable.id, req.params.id));
  res.status(204).send();
});

function mapContent(row: typeof contentPackagesTable.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    language: row.language,
    category: row.category,
    thumbnail_url: row.thumbnailUrl,
    duration_minutes: row.durationMinutes,
    is_free: row.isFree,
    price_per_journey: row.pricePerJourney ? parseFloat(row.pricePerJourney) : 0,
    ott_partner: row.ottPartner,
    is_active: row.isActive,
    created_at: row.createdAt.toISOString(),
  };
}

export default router;
