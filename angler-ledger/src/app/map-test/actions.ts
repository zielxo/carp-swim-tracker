"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

interface CreateSpotInput {
  name: string;
  lat: number;
  lng: number;
  depth: number;
  bottomType: string;
  feature: string;
  distance: number;
  swimId: string;
}

export async function saveSpotToDatabase(data: CreateSpotInput) {
  try {
    // Writes new row into PostgreSQL Spot tablet via Prisma
    const newSpot = await prisma.spot.create({
      data: {
        name: data.name || "Unnamed Spot",
        lat: data.lat,
        lng: data.lng,
        depth: data.depth || null,
        bottomType: data.bottomType || null,
        feature: data.feature || null,
        distance: data.distance || null,
        swimId: data.swimId, 
      },
    });

    // Clear Next.js cache to instantly show new pins
    revalidatePath("/map-test");

    return { success: true, spot: newSpot };
  } catch (error) {
    console.error("Failed to save angling spot:", error);
    return { success: false, error: "Database transaction failed" };
  }
}