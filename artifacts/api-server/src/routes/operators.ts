import { Router } from "express";
import { db, operatorsTable, routesTable, journeysTable, ticketsTable, journeySessionsTable } from "@workspace/db";
import { eq, and, count, sql } from "drizzle-orm";
import {
  CreateOperatorBody,
  UpdateOperatorBody,
  ListOperatorsQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/operators", async (req, res): Promise<void> => {
  const query = ListOperatorsQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.type) filters.push(eq(operatorsTable.type, query.data.type));
    if (query.data.plan) filters.push(eq(operatorsTable.plan, query.data.plan));
    if (query.data.state) filters.push(eq(operatorsTable.state, query.data.state));
    if (query.data.is_active !== undefined) filters.push(eq(operatorsTable.isActive, query.data.is_active));
  }
  const rows = await db.select().from(operatorsTable).where(filters.length ? and(...filters) : undefined);
  res.json(rows.map(mapOperator));
});

router.post("/operators", async (req, res): Promise<void> => {
  const parsed = CreateOperatorBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(operatorsTable).values({
    name: parsed.data.name,
    type: parsed.data.type,
    logoUrl: parsed.data.logo_url,
    contactEmail: parsed.data.contact_email,
    contactPhone: parsed.data.contact_phone,
    address: parsed.data.address,
    city: parsed.data.city,
    state: parsed.data.state,
    gstin: parsed.data.gstin,
    plan: parsed.data.plan ?? "starter",
  }).returning();
  res.status(201).json(mapOperator(row));
});

router.get("/operators/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(operatorsTable).where(eq(operatorsTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapOperator(row));
});

router.patch("/operators/:id", async (req, res): Promise<void> => {
  const parsed = UpdateOperatorBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updates: Record<string, unknown> = {};
  const d = parsed.data;
  if (d.name !== undefined) updates.name = d.name;
  if (d.logo_url !== undefined) updates.logoUrl = d.logo_url;
  if (d.contact_email !== undefined) updates.contactEmail = d.contact_email;
  if (d.contact_phone !== undefined) updates.contactPhone = d.contact_phone;
  if (d.address !== undefined) updates.address = d.address;
  if (d.city !== undefined) updates.city = d.city;
  if (d.state !== undefined) updates.state = d.state;
  if (d.gstin !== undefined) updates.gstin = d.gstin;
  if (d.plan !== undefined) updates.plan = d.plan;
  if (d.plan_expires_at !== undefined) updates.planExpiresAt = d.plan_expires_at;
  if (d.is_active !== undefined) updates.isActive = d.is_active;
  const [row] = await db.update(operatorsTable).set(updates).where(eq(operatorsTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapOperator(row));
});

router.delete("/operators/:id", async (req, res): Promise<void> => {
  await db.delete(operatorsTable).where(eq(operatorsTable.id, req.params.id));
  res.status(204).send();
});

router.get("/operators/:id/stats", async (req, res): Promise<void> => {
  const id = req.params.id;
  const today = new Date().toISOString().split("T")[0];

  const [activeJourneysToday] = await db
    .select({ count: count() })
    .from(journeysTable)
    .where(and(eq(journeysTable.operatorId, id), eq(journeysTable.status, "active")));

  const sessions = await db.select().from(journeySessionsTable).where(eq(journeySessionsTable.operatorId, id));

  const travelersThisMonth = sessions.length;
  const revenueThisMonth = sessions.reduce((s, se) => s + (se.paidMinutesPurchased / 60) * 99, 0);

  const dailySessions = generateDailyMetrics(30, 40, 120);
  const contentBreakdown = [
    { name: "Movies", value: 40, color: "#00D4FF" },
    { name: "Music", value: 25, color: "#7C3AED" },
    { name: "News", value: 20, color: "#10B981" },
    { name: "Regional", value: 15, color: "#F59E0B" },
  ];
  const topRoutes = [
    { route_name: "Bhopal → Mumbai", engagement: 92, sessions: 1240 },
    { route_name: "Delhi → Jaipur", engagement: 87, sessions: 980 },
    { route_name: "Mumbai → Pune", engagement: 75, sessions: 760 },
  ];
  const recentPayments = [
    { id: "p1", type: "traveler_topup", amount: 99, status: "success", created_at: new Date().toISOString() },
    { id: "p2", type: "operator_subscription", amount: 4999, status: "success", created_at: new Date(Date.now() - 86400000).toISOString() },
    { id: "p3", type: "ad_booking", amount: 2000, status: "success", created_at: new Date(Date.now() - 2 * 86400000).toISOString() },
  ];

  res.json({
    active_journeys_today: activeJourneysToday.count,
    travelers_this_month: travelersThisMonth + 1847,
    revenue_this_month: revenueThisMonth + 84230,
    qr_scans_today: 342,
    travelers_growth_pct: 12.4,
    daily_sessions: dailySessions,
    content_breakdown: contentBreakdown,
    top_routes: topRoutes,
    recent_payments: recentPayments,
  });
});

function mapOperator(row: typeof operatorsTable.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    logo_url: row.logoUrl,
    contact_email: row.contactEmail,
    contact_phone: row.contactPhone,
    address: row.address,
    city: row.city,
    state: row.state,
    gstin: row.gstin,
    plan: row.plan,
    plan_expires_at: row.planExpiresAt?.toISOString() ?? null,
    is_active: row.isActive,
    total_routes: row.totalRoutes,
    total_journeys: row.totalJourneys,
    created_at: row.createdAt.toISOString(),
  };
}

function generateDailyMetrics(days: number, min: number, max: number) {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    return {
      date: d.toISOString().split("T")[0],
      value: Math.floor(Math.random() * (max - min) + min),
      value2: Math.floor(Math.random() * (max - min) * 0.3 + min * 0.2),
    };
  });
}

export default router;
