import { Router } from "express";
import { db, routesTable, operatorsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateRouteBody,
  UpdateRouteBody,
  ListRoutesQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/routes", async (req, res): Promise<void> => {
  const query = ListRoutesQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.operator_id) filters.push(eq(routesTable.operatorId, query.data.operator_id));
    if (query.data.is_active !== undefined) filters.push(eq(routesTable.isActive, query.data.is_active));
  }
  const rows = await db.select().from(routesTable).where(filters.length ? and(...filters) : undefined);
  res.json(rows.map(mapRoute));
});

router.post("/routes", async (req, res): Promise<void> => {
  const parsed = CreateRouteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [row] = await db.insert(routesTable).values({
    operatorId: d.operator_id,
    name: d.name,
    originCity: d.origin_city,
    destinationCity: d.destination_city,
    originLat: d.origin_lat,
    originLng: d.origin_lng,
    destinationLat: d.destination_lat,
    destinationLng: d.destination_lng,
    distanceKm: d.distance_km,
    durationMinutes: d.duration_minutes,
    vehicleType: d.vehicle_type,
  }).returning();

  // update operator route count
  await db
    .update(operatorsTable)
    .set({ totalRoutes: db.$count(routesTable, eq(routesTable.operatorId, d.operator_id)) } as Record<string, unknown>)
    .where(eq(operatorsTable.id, d.operator_id));

  res.status(201).json(mapRoute(row));
});

router.get("/routes/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(routesTable).where(eq(routesTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapRoute(row));
});

router.patch("/routes/:id", async (req, res): Promise<void> => {
  const parsed = UpdateRouteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const updates: Record<string, unknown> = {};
  if (d.name !== undefined) updates.name = d.name;
  if (d.origin_city !== undefined) updates.originCity = d.origin_city;
  if (d.destination_city !== undefined) updates.destinationCity = d.destination_city;
  if (d.distance_km !== undefined) updates.distanceKm = d.distance_km;
  if (d.duration_minutes !== undefined) updates.durationMinutes = d.duration_minutes;
  if (d.vehicle_type !== undefined) updates.vehicleType = d.vehicle_type;
  if (d.is_active !== undefined) updates.isActive = d.is_active;
  const [row] = await db.update(routesTable).set(updates).where(eq(routesTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapRoute(row));
});

router.delete("/routes/:id", async (req, res): Promise<void> => {
  await db.delete(routesTable).where(eq(routesTable.id, req.params.id));
  res.status(204).send();
});

function mapRoute(row: typeof routesTable.$inferSelect) {
  return {
    id: row.id,
    operator_id: row.operatorId,
    name: row.name,
    origin_city: row.originCity,
    destination_city: row.destinationCity,
    origin_lat: row.originLat,
    origin_lng: row.originLng,
    destination_lat: row.destinationLat,
    destination_lng: row.destinationLng,
    distance_km: row.distanceKm,
    duration_minutes: row.durationMinutes,
    vehicle_type: row.vehicleType,
    is_active: row.isActive,
    created_at: row.createdAt.toISOString(),
  };
}

export default router;
