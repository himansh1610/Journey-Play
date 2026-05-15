import { Router } from "express";
import { db, businessesTable } from "@workspace/db";

const router = Router();

router.get("/recommendations", async (req, res): Promise<void> => {
  const type = (req.query.type as string) || undefined;
  const businesses = await db.select().from(businessesTable).limit(10);

  const recommendations = businesses.slice(0, 6).map((b, i) => ({
    id: `rec-${b.id}-${i}`,
    type: type ?? (["food", "hotel", "attraction", "content", "ad"][i % 5]),
    entity_id: b.id,
    entity_name: b.name,
    score: parseFloat((Math.random() * 0.4 + 0.6).toFixed(2)),
    reason: getRecommendationReason(b.category),
    business: {
      id: b.id,
      name: b.name,
      category: b.category,
      description: b.description,
      logo_url: b.logoUrl,
      phone: b.phone,
      website: b.website,
      address: b.address,
      city: b.city,
      state: b.state,
      lat: b.lat,
      lng: b.lng,
      is_verified: b.isVerified,
      is_active: b.isActive,
      created_at: b.createdAt.toISOString(),
    },
    distance_km: parseFloat((Math.random() * 45 + 5).toFixed(1)),
    is_sponsored: i < 2,
    created_at: new Date().toISOString(),
  }));

  res.json(recommendations);
});

function getRecommendationReason(category: string): string {
  const reasons: Record<string, string> = {
    restaurant: "Popular with travelers on this route",
    hotel: "Highly rated by bus travelers",
    tourism: "Top attraction near your route",
    pharmacy: "Essential services near route",
    fuel: "Convenient stop on your journey",
    atm: "Banking services nearby",
    shop: "Local shopping near your stop",
  };
  return reasons[category] ?? "Recommended for you";
}

export default router;
