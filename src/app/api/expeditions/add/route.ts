import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Expedition from "@/models/expedition.model";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const expeditionData = {
      title: body.title,
      location: body.location,
      duration: body.duration,
      difficulty: body.difficulty,
      budget: body.budget,
      price: body.price,
      groupSize: body.groupSize,
      elevation: body.maxElevation,
      images: body.images || [],
      description: body.description,
      highlights: body.highlights || [],
      itinerary: body.itinerary || [],
      included: body.included || [],
      notIncluded: body.notIncluded || [],
    };

    const expedition = await Expedition.create(expeditionData);

    return NextResponse.json({ success: true, expedition }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Failed to add expedition" },
      { status: 500 }
    );
  }
}
