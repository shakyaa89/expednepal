import connectDB from "@/lib/db";
import Expedition from "@/models/expedition.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await context.params;

  try {
    const expedition = await Expedition.findById(id);

    if (!expedition) {
      return NextResponse.json(
        { success: false, message: "Expedition not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: expedition }, { status: 200 });
  } catch (err) {
    console.error("Error fetching expeditions:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await context.params;

  try {
    await Expedition.deleteOne({ _id: id });

    return NextResponse.json(
      { message: "Successfully Deleted" },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error deleting expedition!", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  try {
    const body = await req.json();

    const { id } = await context.params;

    const {
      title,
      location,
      duration,
      difficulty,
      budget,
      price,
      groupSize,
      elevation,
      images,
      description,
      highlights,
      itinerary,
      included,
      notIncluded,
    } = body;

    const updated = await Expedition.findByIdAndUpdate(
      id,
      {
        title,
        location,
        duration,
        difficulty,
        budget,
        price,
        groupSize,
        elevation,
        images,
        description,
        highlights,
        itinerary,
        included,
        notIncluded,
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Expedition not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("Error updating expedition:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
