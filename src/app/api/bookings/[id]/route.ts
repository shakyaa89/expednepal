import connectDB from "@/lib/db";
import Booking from "@/models/booking.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await context.params;
    if (!id) {
      return NextResponse.json(
        { message: "Missing booking id" },
        { status: 400 }
      );
    }

    const booking = await Booking.findById(id)
      .populate("expedition")
      .populate("user");

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: booking }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;
    if (!id)
      return NextResponse.json(
        { message: "Missing booking id" },
        { status: 400 }
      );

    const body = await req.json();

    const booking = await Booking.findByIdAndUpdate(id, body, {
      runValidators: true,
    })
      .populate("expedition")
      .populate("user");

    if (!booking)
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );

    return NextResponse.json({ message: "Booking updated" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
