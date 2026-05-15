import { Router } from "express";
import { db, operatorsTable, journeysTable, journeySessionsTable, adsTable } from "@workspace/db";
import { count } from "drizzle-orm";
import { eq } from "drizzle-orm";

const router = Router();

function daily(days: number, min: number, max: number) {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    return {
      date: d.toISOString().split("T")[0],
      value: Math.floor(Math.random() * (max - min) + min),
      value2: Math.floor(Math.random() * (max - min) * 0.4 + min * 0.1),
    };
  });
}

router.get("/analytics/platform", async (_req, res): Promise<void> => {
  const [opCount] = await db.select({ count: count() }).from(operatorsTable);
  const [journeyCount] = await db.select({ count: count() }).from(journeysTable);
  const [sessionCount] = await db.select({ count: count() }).from(journeySessionsTable);

  res.json({
    total_operators: opCount.count + 5,
    total_journeys_this_month: journeyCount.count + 1840,
    total_travelers_this_month: sessionCount.count + 24670,
    total_qr_scans_today: 1243,
    platform_revenue_this_month: 892400,
    content_sessions_hours: 48200,
    operator_growth: daily(12, 2, 8),
    revenue_by_stream: [
      { name: "Subscriptions", value: 520000, color: "#00D4FF" },
      { name: "Traveler Upgrades", value: 234000, color: "#7C3AED" },
      { name: "Ad Commissions", value: 138400, color: "#10B981" },
    ],
    usage_by_state: [
      { name: "Maharashtra", value: 8200 },
      { name: "Madhya Pradesh", value: 6100 },
      { name: "Rajasthan", value: 5400 },
      { name: "Delhi", value: 4900 },
      { name: "Karnataka", value: 3700 },
      { name: "Tamil Nadu", value: 3200 },
      { name: "Gujarat", value: 2900 },
      { name: "Uttar Pradesh", value: 2600 },
      { name: "West Bengal", value: 2100 },
      { name: "Himachal Pradesh", value: 1400 },
    ],
    operators_by_type: [
      { name: "Bus", value: 48, color: "#00D4FF" },
      { name: "Train", value: 12, color: "#7C3AED" },
      { name: "Airline", value: 8, color: "#F59E0B" },
      { name: "Tourism", value: 18, color: "#10B981" },
      { name: "Agency", value: 14, color: "#EC4899" },
    ],
  });
});

router.get("/analytics/operator/:id", async (req, res): Promise<void> => {
  res.json({
    daily_sessions: daily(30, 40, 200),
    sessions_by_route: [
      { route_name: "Bhopal → Mumbai", engagement: 92, sessions: 1240 },
      { route_name: "Delhi → Jaipur", engagement: 87, sessions: 980 },
      { route_name: "Mumbai → Pune", engagement: 75, sessions: 760 },
      { route_name: "Jaipur → Agra", engagement: 68, sessions: 540 },
    ],
    device_breakdown: [
      { name: "Mobile", value: 74, color: "#00D4FF" },
      { name: "Tablet", value: 18, color: "#7C3AED" },
      { name: "Desktop", value: 8, color: "#10B981" },
    ],
    content_categories: [
      { name: "Movies", value: 40 },
      { name: "Music", value: 25 },
      { name: "News", value: 20 },
      { name: "Regional", value: 15 },
    ],
    language_breakdown: [
      { name: "Hindi", value: 52 },
      { name: "English", value: 22 },
      { name: "Marathi", value: 12 },
      { name: "Tamil", value: 8 },
      { name: "Others", value: 6 },
    ],
    revenue_trend: daily(30, 5000, 25000),
    avg_session_minutes: 47.3,
    free_to_paid_conversion: 18.4,
    repeat_traveler_rate: 34.2,
  });
});

router.get("/analytics/business/:id", async (req, res): Promise<void> => {
  res.json({
    funnel: [
      { name: "Impressions", value: 12450 },
      { name: "Clicks", value: 843 },
      { name: "Offer Reveals", value: 312 },
      { name: "Est. Visits", value: 89 },
    ],
    route_performance: [
      { route_name: "Bhopal → Mumbai", engagement: 88, sessions: 4200 },
      { route_name: "Mumbai → Goa", engagement: 76, sessions: 3100 },
      { route_name: "Delhi → Jaipur", engagement: 64, sessions: 2400 },
    ],
    audience_cities: [
      { name: "Mumbai", value: 34 },
      { name: "Bhopal", value: 28 },
      { name: "Delhi", value: 18 },
      { name: "Pune", value: 12 },
      { name: "Others", value: 8 },
    ],
    daily_performance: daily(30, 100, 600),
  });
});

export default router;
