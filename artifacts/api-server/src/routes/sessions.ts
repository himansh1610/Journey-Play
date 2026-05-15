import { Router } from "express";
import { db, journeySessionsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateSessionBody,
  UpdateSessionBody,
  ListSessionsQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/sessions", async (req, res): Promise<void> => {
  const query = ListSessionsQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.operator_id) filters.push(eq(journeySessionsTable.operatorId, query.data.operator_id));
    if (query.data.journey_id) filters.push(eq(journeySessionsTable.journeyId, query.data.journey_id));
  }
  const rows = await db.select().from(journeySessionsTable).where(filters.length ? and(...filters) : undefined);
  res.json(rows.map(mapSession));
});

router.post("/sessions", async (req, res): Promise<void> => {
  const parsed = CreateSessionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [row] = await db.insert(journeySessionsTable).values({
    ticketId: d.ticket_id,
    operatorId: d.operator_id,
    journeyId: d.journey_id,
    deviceType: d.device_type,
    bandwidthMode: d.bandwidth_mode,
    passengerName: d.passenger_name,
    seat: d.seat,
    route: d.route,
  }).returning();
  res.status(201).json(mapSession(row));
});

router.get("/sessions/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(journeySessionsTable).where(eq(journeySessionsTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapSession(row));
});

router.patch("/sessions/:id", async (req, res): Promise<void> => {
  const parsed = UpdateSessionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const updates: Record<string, unknown> = {};
  if (d.free_minutes_used !== undefined) updates.freeMinutesUsed = d.free_minutes_used;
  if (d.paid_minutes_purchased !== undefined) updates.paidMinutesPurchased = d.paid_minutes_purchased;
  if (d.total_minutes_watched !== undefined) updates.totalMinutesWatched = d.total_minutes_watched;
  if (d.bandwidth_mode !== undefined) updates.bandwidthMode = d.bandwidth_mode;
  if (d.ended_at !== undefined) updates.endedAt = new Date(d.ended_at);
  const [row] = await db.update(journeySessionsTable).set(updates).where(eq(journeySessionsTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapSession(row));
});

function mapSession(row: typeof journeySessionsTable.$inferSelect) {
  return {
    id: row.id,
    ticket_id: row.ticketId,
    operator_id: row.operatorId,
    journey_id: row.journeyId,
    free_minutes_used: row.freeMinutesUsed,
    free_minutes_total: row.freeMinutesTotal,
    paid_minutes_purchased: row.paidMinutesPurchased,
    total_minutes_watched: row.totalMinutesWatched,
    device_type: row.deviceType,
    bandwidth_mode: row.bandwidthMode,
    passenger_name: row.passengerName,
    seat: row.seat,
    route: row.route,
    started_at: row.startedAt.toISOString(),
    ended_at: row.endedAt?.toISOString() ?? null,
  };
}

export default router;
