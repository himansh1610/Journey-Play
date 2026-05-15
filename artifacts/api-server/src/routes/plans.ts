import { Router } from "express";
import { db, plansTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreatePlanBody, UpdatePlanBody } from "@workspace/api-zod";

const router = Router();

router.get("/plans", async (_req, res): Promise<void> => {
  const rows = await db.select().from(plansTable);
  res.json(rows.map(mapPlan));
});

router.post("/plans", async (req, res): Promise<void> => {
  const parsed = CreatePlanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [row] = await db.insert(plansTable).values({
    name: d.name,
    priceMonthly: d.price_monthly?.toString(),
    maxRoutes: d.max_routes,
    maxJourneysPerMonth: d.max_journeys_per_month,
    analyticsAccess: d.analytics_access ?? false,
    customBranding: d.custom_branding ?? false,
    prioritySupport: d.priority_support ?? false,
    apiAccess: d.api_access ?? false,
  }).returning();
  res.status(201).json(mapPlan(row));
});

router.patch("/plans/:id", async (req, res): Promise<void> => {
  const parsed = UpdatePlanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const updates: Record<string, unknown> = {};
  if (d.price_monthly !== undefined) updates.priceMonthly = d.price_monthly.toString();
  if (d.max_routes !== undefined) updates.maxRoutes = d.max_routes;
  if (d.max_journeys_per_month !== undefined) updates.maxJourneysPerMonth = d.max_journeys_per_month;
  if (d.analytics_access !== undefined) updates.analyticsAccess = d.analytics_access;
  if (d.custom_branding !== undefined) updates.customBranding = d.custom_branding;
  if (d.priority_support !== undefined) updates.prioritySupport = d.priority_support;
  if (d.api_access !== undefined) updates.apiAccess = d.api_access;
  const [row] = await db.update(plansTable).set(updates).where(eq(plansTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapPlan(row));
});

function mapPlan(row: typeof plansTable.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    price_monthly: row.priceMonthly ? parseFloat(row.priceMonthly) : null,
    max_routes: row.maxRoutes,
    max_journeys_per_month: row.maxJourneysPerMonth,
    analytics_access: row.analyticsAccess,
    custom_branding: row.customBranding,
    priority_support: row.prioritySupport,
    api_access: row.apiAccess,
  };
}

export default router;
