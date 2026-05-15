import { Router } from "express";
import { db, ticketsTable, journeysTable, routesTable, journeySessionsTable } from "@workspace/db";
import { eq, and, ilike, or, count } from "drizzle-orm";
import { randomUUID } from "crypto";
import {
  CreateTicketBody,
  UpdateTicketBody,
  ListTicketsQueryParams,
  GetTicketStatsQueryParams,
  VerifyQrTokenBody,
} from "@workspace/api-zod";

const router = Router();

router.get("/tickets/stats", async (req, res): Promise<void> => {
  const query = GetTicketStatsQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success && query.data.operator_id) {
    filters.push(eq(ticketsTable.operatorId, query.data.operator_id));
  }
  const rows = await db.select().from(ticketsTable).where(filters.length ? and(...filters) : undefined);
  res.json({
    total: rows.length,
    active: rows.filter(r => r.status === "active").length,
    used: rows.filter(r => r.status === "used").length,
    expired: rows.filter(r => r.status === "expired").length,
    cancelled: rows.filter(r => r.status === "cancelled").length,
  });
});

router.post("/tickets/verify-qr", async (req, res): Promise<void> => {
  const parsed = VerifyQrTokenBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { qr_token } = parsed.data;
  const [ticket] = await db.select().from(ticketsTable).where(eq(ticketsTable.qrToken, qr_token));
  if (!ticket) {
    res.json({ valid: false, error: "Invalid or expired QR code" });
    return;
  }
  if (ticket.status === "cancelled" || ticket.status === "expired") {
    res.json({ valid: false, error: "QR code has been cancelled or expired" });
    return;
  }
  if (ticket.qrExpiresAt && new Date(ticket.qrExpiresAt) < new Date()) {
    res.json({ valid: false, error: "QR code has expired" });
    return;
  }

  // Get or create session
  let session;
  const [existing] = await db.select().from(journeySessionsTable).where(eq(journeySessionsTable.ticketId, ticket.id));
  if (existing) {
    session = existing;
  } else {
    const journey = ticket.journeyId
      ? (await db.select().from(journeysTable).where(eq(journeysTable.id, ticket.journeyId)))[0]
      : null;
    const route = journey?.routeId
      ? (await db.select().from(routesTable).where(eq(routesTable.id, journey.routeId)))[0]
      : null;

    const [newSession] = await db.insert(journeySessionsTable).values({
      ticketId: ticket.id,
      operatorId: ticket.operatorId,
      journeyId: ticket.journeyId,
      passengerName: ticket.passengerName,
      seat: ticket.seatNumber,
      route: route ? `${route.originCity} → ${route.destinationCity}` : null,
      deviceType: "mobile",
      bandwidthMode: "high",
    }).returning();
    session = newSession;

    // Mark ticket as activated
    await db.update(ticketsTable).set({ journeyPlayActivated: true, activatedAt: new Date() }).where(eq(ticketsTable.id, ticket.id));
    // Increment journey QR scan count
    if (ticket.journeyId) {
      await db.update(journeysTable).set({ qrScanCount: (journey?.qrScanCount ?? 0) + 1 }).where(eq(journeysTable.id, ticket.journeyId));
    }
  }

  res.json({
    valid: true,
    ticket: mapTicket(ticket),
    session: mapSession(session),
  });
});

router.get("/tickets", async (req, res): Promise<void> => {
  const query = ListTicketsQueryParams.safeParse(req.query);
  const filters = [];
  if (query.success) {
    if (query.data.operator_id) filters.push(eq(ticketsTable.operatorId, query.data.operator_id));
    if (query.data.journey_id) filters.push(eq(ticketsTable.journeyId, query.data.journey_id));
    if (query.data.status) filters.push(eq(ticketsTable.status, query.data.status));
  }
  const rows = await db.select().from(ticketsTable).where(filters.length ? and(...filters) : undefined);
  res.json(rows.map(mapTicket));
});

router.post("/tickets", async (req, res): Promise<void> => {
  const parsed = CreateTicketBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const qrToken = `JP-${randomUUID().replace(/-/g, "").toUpperCase().slice(0, 16)}`;
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h from now

  const [row] = await db.insert(ticketsTable).values({
    journeyId: d.journey_id,
    operatorId: d.operator_id,
    seatNumber: d.seat_number,
    passengerName: d.passenger_name,
    passengerPhone: d.passenger_phone,
    boardingPoint: d.boarding_point,
    droppingPoint: d.dropping_point,
    fare: d.fare?.toString(),
    qrToken,
    qrExpiresAt: expiresAt,
  }).returning();

  // Increment booked seats
  await db.update(journeysTable).set({ bookedSeats: 1 }).where(eq(journeysTable.id, d.journey_id));

  res.status(201).json(mapTicket(row));
});

router.get("/tickets/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(ticketsTable).where(eq(ticketsTable.id, req.params.id));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapTicket(row));
});

router.patch("/tickets/:id", async (req, res): Promise<void> => {
  const parsed = UpdateTicketBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updates: Record<string, unknown> = {};
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;
  const [row] = await db.update(ticketsTable).set(updates).where(eq(ticketsTable.id, req.params.id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(mapTicket(row));
});

function mapTicket(row: typeof ticketsTable.$inferSelect) {
  return {
    id: row.id,
    journey_id: row.journeyId,
    operator_id: row.operatorId,
    seat_number: row.seatNumber,
    passenger_name: row.passengerName,
    passenger_phone: row.passengerPhone,
    boarding_point: row.boardingPoint,
    dropping_point: row.droppingPoint,
    fare: row.fare ? parseFloat(row.fare) : null,
    qr_token: row.qrToken,
    qr_expires_at: row.qrExpiresAt?.toISOString() ?? null,
    status: row.status,
    journey_play_activated: row.journeyPlayActivated,
    activated_at: row.activatedAt?.toISOString() ?? null,
    created_at: row.createdAt.toISOString(),
  };
}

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
