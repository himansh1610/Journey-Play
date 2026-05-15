import { Router } from "express";
import { db, profilesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { LoginBody, RegisterBody } from "@workspace/api-zod";
import { randomUUID } from "crypto";

const router = Router();

// Simple token store (in-memory for demo — use Redis/DB in prod)
const tokenStore = new Map<string, string>(); // token -> profileId

router.post("/auth/login", async (req, res): Promise<void> => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [user] = await db.select().from(profilesTable).where(eq(profilesTable.email, parsed.data.email));
  if (!user) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }
  const token = `jp_${randomUUID().replace(/-/g, "")}`;
  tokenStore.set(token, user.id);
  res.json({ user: mapProfile(user), token });
});

router.post("/auth/register", async (req, res): Promise<void> => {
  const parsed = RegisterBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const [existing] = await db.select().from(profilesTable).where(eq(profilesTable.email, d.email));
  if (existing) {
    res.status(409).json({ error: "Email already in use" });
    return;
  }
  const [user] = await db.insert(profilesTable).values({
    fullName: d.full_name,
    email: d.email,
    phone: d.phone,
    role: d.role,
  }).returning();
  const token = `jp_${randomUUID().replace(/-/g, "")}`;
  tokenStore.set(token, user.id);
  res.status(201).json({ user: mapProfile(user), token });
});

router.post("/auth/logout", async (req, res): Promise<void> => {
  const auth = req.headers.authorization;
  if (auth?.startsWith("Bearer ")) {
    tokenStore.delete(auth.slice(7));
  }
  res.json({ success: true, message: "Logged out" });
});

router.get("/auth/me", async (req, res): Promise<void> => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const token = auth.slice(7);
  const profileId = tokenStore.get(token);
  if (!profileId) {
    res.status(401).json({ error: "Invalid token" });
    return;
  }
  const [user] = await db.select().from(profilesTable).where(eq(profilesTable.id, profileId));
  if (!user) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(mapProfile(user));
});

function mapProfile(row: typeof profilesTable.$inferSelect) {
  return {
    id: row.id,
    full_name: row.fullName,
    email: row.email,
    phone: row.phone,
    role: row.role,
    avatar_url: row.avatarUrl,
    operator_id: row.operatorId,
    business_id: row.businessId,
    created_at: row.createdAt.toISOString(),
  };
}

export default router;
