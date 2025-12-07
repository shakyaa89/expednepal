import connectDB from "@/lib/db";
import Expedition from "@/models/expedition.model";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();

  try {
    const expeditions = await Expedition.find().sort({ createdAt: -1 });
    return NextResponse.json({ data: expeditions }, { status: 200 });
  } catch (err) {
    console.error("Error fetching expeditions:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
