import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Clear tables for idempotent local seeds
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.message.deleteMany();
  await prisma.messageThread.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.product.deleteMany();
  await prisma.availabilitySlot.deleteMany();
  await prisma.review.deleteMany();
  await prisma.farmerProfile.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  const buyer = await prisma.user.create({
    data: {
      email: "buyer@example.com",
      name: "Buyer One",
      passwordHash,
      role: Role.BUYER,
      city: "Springfield",
    },
  });

  const farmerUser = await prisma.user.create({
    data: {
      email: "farmer@example.com",
      name: "Farmer One",
      passwordHash,
      role: Role.FARMER,
      city: "Springfield",
      farmerProfile: {
        create: {
          businessName: "Green Fields Farm",
          description: "Seasonal vegetables, free-range eggs, and honey",
          city: "Springfield",
          latitude: 37.2153,
          longitude: -93.2982,
          deliveryRadiusKm: 30,
          isActive: true,
          products: {
            create: [
              { name: "Tomatoes", priceCents: 400, unit: "kg", category: "vegetables" },
              { name: "Eggs (dozen)", priceCents: 500, unit: "dozen", category: "eggs" },
              { name: "Honey", priceCents: 1200, unit: "jar", category: "honey" },
            ],
          },
        },
      },
    },
    include: { farmerProfile: true },
  });

  const farmer2 = await prisma.user.create({
    data: {
      email: "orchard@example.com",
      name: "Sunny Orchard",
      passwordHash,
      role: Role.FARMER,
      city: "Shelbyville",
      farmerProfile: {
        create: {
          businessName: "Sunny Orchard",
          description: "Fresh seasonal fruits",
          city: "Shelbyville",
          latitude: 38.0,
          longitude: -92.9,
          deliveryRadiusKm: 50,
          isActive: true,
          products: {
            create: [
              { name: "Apples", priceCents: 350, unit: "kg", category: "fruit" },
              { name: "Pears", priceCents: 400, unit: "kg", category: "fruit" },
            ],
          },
        },
      },
    },
  });

  console.log({ buyer: buyer.email, farmer: farmerUser.email, farmer2: farmer2.email });
}

main().finally(async () => {
  await prisma.$disconnect();
});
