import { Router } from "express";
import { db, journeysTable, routesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateJourneyBody,
  UpdateJourneyBody,
  ListJourneysQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/journeys", async (req, res): Promise<void> => {
  const query = ListJourneysQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.operator_id) filters.push(eq(journeysTable.operatorId, query.data.operator_id));
    if (query.data.route_id) filters.push(eq(journeysTable.routeId, query.data.route_id));
    if (query.data.status) filters.push(eq(journeysTable.status, query.data.status));
  }
  const rows = await db.select().from(journeysTable).where(filters.length ? and(...filters) : undefined);

  const routeIds = [...new Set(rows.map(r => r.routeId))];
  const routes = routeIds.length
    ? await db.select().from(routesTable).where(eq(routesTable.id, routeIds[0]))
    : [];
  const routeMap = new Map(routes.map(r => [r.id, r]));

  res.json(rows.map(r => mapJourney(r, routeMap.get(r.routeId))));
});

router.post("/journeys", async (req, res): Promise<void> => {
  const parsed = CreateJourneyBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [row] = await db.insert(journeysTable).values({
    routeId: d.route_id,
    operatorId: d.operator_id,
    journeyDate: d.journey_date,
    departureTime: d.departure_time,
    arrivalTime: d.arrival_time,
    vehicleNumber: d.vehicle_number,
    seatCapacity: d.seat_capacity,
  }).returning();
  res.status(201).json(mapJourney(row));
});

router.get("/journeys/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(journeysTable).where(eq(journeysTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  const [route] = await db.select().from(routesTable).where(eq(routesTable.id, row.routeId));
  res.json(mapJourney(row, route));
});

router.patch("/journeys/:id", async (req, res): Promise<void> => {
  const parsed = UpdateJourneyBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const updates: Record<string, unknown> = {};
  if (d.status !== undefined) updates.status = d.status;
  if (d.vehicle_number !== undefined) updates.vehicleNumber = d.vehicle_number;
  if (d.seat_capacity !== undefined) updates.seatCapacity = d.seat_capacity;
  const [row] = await db.update(journeysTable).set(updates).where(eq(journeysTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapJourney(row));
});

function mapJourney(row: typeof journeysTable.$inferSelect, route?: typeof routesTable.$inferSelect) {
  return {
    id: row.id,
    route_id: row.routeId,
    operator_id: row.operatorId,
    journey_date: row.journeyDate,
    departure_time: row.departureTime,
    arrival_time: row.arrivalTime,
    vehicle_number: row.vehicleNumber,
    seat_capacity: row.seatCapacity,
    booked_seats: row.bookedSeats,
    status: row.status,
    qr_scan_count: row.qrScanCount,
    route_name: route ? route.name : null,
    origin_city: route ? route.originCity : null,
    destination_city: route ? route.destinationCity : null,
    created_at: row.createdAt.toISOString(),
  };
}

export default router;
