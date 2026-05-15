import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set");
  }

  return databaseUrl;
}

const adapter = new PrismaPg({ connectionString: getDatabaseUrl() });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Start seeding... 🎣");

  // 1. Create/Update a User
  // Upsert prevents errors if you run the script multiple times
  const user = await prisma.user.upsert({
    where: { email: "christian@example.com" },
    update: {},
    create: {
      email: "christian@example.com",
      name: "Christian van Schalkwyk",
    },
  });

  // 2. Create a Swim (The location)
  const swim = await prisma.swim.create({
    data: {
      name: "The Reeds - North Bank",
      lat: 29.9847,
      lng: -97.8774,
      userId: user.id,
    },
  });

  // 3. Create a Spot (The specific rod placement in that swim)
  const spot = await prisma.spot.create({
    data: {
      name: "Gravel Hump",
      depth: 12.5,
      bottomtype: "Gravel",
      feature: "Plateau",
      distance: 15.0, // 15 wraps
      swimId: swim.id,
    },
  });

  // 4. Create a Session (The timeframe)
  // We link this to the Swim and the User
  const session = await prisma.session.create({
    data: {
      startTime: new Date(),
      summary: "First test session of the year. High pressure but clear water.",
      swimId: swim.id,
      userId: user.id,
    },
  });

  // 5. Create a Test Catch
  // Now we have both spotId and sessionId to link to!
  const catchRecord = await prisma.catch.create({
    data: {
      weight: 24.5,
      hookBait: "Scopex Squid Boilie",
      liquidFlavor: "Amino Blend",
      rigType: "Ronnie Rig",
      pressure: 1012,
      airTemp: 72,
      caughtAt: new Date(),
      spotId: spot.id,
      sessionId: session.id,
    },
  });

  console.log("Seeding finished successfully! Check Supabase or Prisma Studio.");
  console.log(`Created Catch ID: ${catchRecord.id}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
