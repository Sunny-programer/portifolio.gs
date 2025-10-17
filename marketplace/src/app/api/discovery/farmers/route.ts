import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const city = (searchParams.get("city") || "").trim();
  const category = (searchParams.get("category") || "").trim();

  const farmers = await prisma.farmerProfile.findMany({
    where: {
      isActive: true,
      AND: [
        city ? { city: { contains: city, mode: "insensitive" } } : {},
        q
          ? {
              OR: [
                { businessName: { contains: q, mode: "insensitive" } },
                { description: { contains: q, mode: "insensitive" } },
                { products: { some: { name: { contains: q, mode: "insensitive" } } } },
              ],
            }
          : {},
        category ? { products: { some: { category: { equals: category } } } } : {},
      ],
    },
    include: {
      products: {
        where: {
          isAvailable: true,
        },
        take: 6,
        orderBy: { createdAt: "desc" },
      },
      reviews: true,
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return NextResponse.json(
    farmers.map((f) => ({
      id: f.id,
      businessName: f.businessName,
      city: f.city,
      latitude: f.latitude,
      longitude: f.longitude,
      deliveryRadiusKm: f.deliveryRadiusKm,
      products: f.products.map((p) => ({ id: p.id, name: p.name, priceCents: p.priceCents, unit: p.unit, category: p.category, imageUrl: p.imageUrl })),
      avgRating:
        f.reviews.length > 0
          ? f.reviews.reduce((acc, r) => acc + r.rating, 0) / f.reviews.length
          : null,
      reviewsCount: f.reviews.length,
    }))
  );
}
