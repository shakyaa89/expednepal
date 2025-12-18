import connectDB from "@/lib/db";
import Booking from "@/models/booking.model";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();

  try {
    const bookings = await Booking.find()
      .populate("expedition")
      .populate("user")
      .sort({ _id: -1 });

    return NextResponse.json({ data: bookings }, { status: 200 });
  } catch (err) {
    console.error("Error fetching expeditions:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
