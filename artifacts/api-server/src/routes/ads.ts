import { Router } from "express";
import { db, adsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateAdBody,
  UpdateAdBody,
  ListAdsQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/ads", async (req, res): Promise<void> => {
  const query = ListAdsQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.business_id) filters.push(eq(adsTable.businessId, query.data.business_id));
    if (query.data.status) filters.push(eq(adsTable.status, query.data.status));
  }
  const rows = await db.select().from(adsTable).where(filters.length ? and(...filters) : undefined);
  res.json(rows.map(mapAd));
});

router.post("/ads", async (req, res): Promise<void> => {
  const parsed = CreateAdBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [row] = await db.insert(adsTable).values({
    businessId: d.business_id,
    title: d.title,
    body: d.body,
    imageUrl: d.image_url,
    ctaText: d.cta_text,
    ctaUrl: d.cta_url,
    adType: d.ad_type,
    targetCities: d.target_cities ?? [],
    radiusKm: d.radius_km ?? 50,
    budget: d.budget?.toString(),
    startsAt: d.starts_at ? new Date(d.starts_at) : undefined,
    endsAt: d.ends_at ? new Date(d.ends_at) : undefined,
  }).returning();
  res.status(201).json(mapAd(row));
});

router.get("/ads/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(adsTable).where(eq(adsTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapAd(row));
});

router.patch("/ads/:id", async (req, res): Promise<void> => {
  const parsed = UpdateAdBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const updates: Record<string, unknown> = {};
  if (d.title !== undefined) updates.title = d.title;
  if (d.body !== undefined) updates.body = d.body;
  if (d.image_url !== undefined) updates.imageUrl = d.image_url;
  if (d.cta_text !== undefined) updates.ctaText = d.cta_text;
  if (d.cta_url !== undefined) updates.ctaUrl = d.cta_url;
  if (d.target_cities !== undefined) updates.targetCities = d.target_cities;
  if (d.radius_km !== undefined) updates.radiusKm = d.radius_km;
  if (d.budget !== undefined) updates.budget = d.budget.toString();
  if (d.status !== undefined) updates.status = d.status;
  if (d.starts_at !== undefined) updates.startsAt = new Date(d.starts_at);
  if (d.ends_at !== undefined) updates.endsAt = new Date(d.ends_at);
  const [row] = await db.update(adsTable).set(updates).where(eq(adsTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapAd(row));
});

function mapAd(row: typeof adsTable.$inferSelect) {
  return {
    id: row.id,
    business_id: row.businessId,
    title: row.title,
    body: row.body,
    image_url: row.imageUrl,
    cta_text: row.ctaText,
    cta_url: row.ctaUrl,
    ad_type: row.adType,
    target_cities: row.targetCities ?? [],
    radius_km: row.radiusKm,
    budget: row.budget ? parseFloat(row.budget) : null,
    spent: parseFloat(row.spent ?? "0"),
    impressions: row.impressions,
    clicks: row.clicks,
    status: row.status,
    starts_at: row.startsAt?.toISOString() ?? null,
    ends_at: row.endsAt?.toISOString() ?? null,
    created_at: row.createdAt.toISOString(),
  };
}

export default router;
