import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Booking from "@/models/booking.model";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      expedition,
      user,
      numOfPeople,
      startDate,
      experienceLevel,
      specialRequests,
      emergencyContactName,
      emergencyContactNumber,
      dietaryRestrictions,
      medicalConditions,
    } = body;

    if (
      numOfPeople == null ||
      !startDate ||
      !experienceLevel ||
      specialRequests == null ||
      !emergencyContactName ||
      !emergencyContactNumber ||
      dietaryRestrictions == null ||
      medicalConditions == null
    ) {
      return NextResponse.json(
        { message: "Missing required booking fields" },
        { status: 400 }
      );
    }

    const bookingData = {
      numOfPeople,
      startDate,
      experienceLevel,
      specialRequests,
      emergencyContactName,
      emergencyContactNumber,
      dietaryRestrictions,
      medicalConditions,
      expedition,
      user,
      status: "pending",
    };

    console.log(bookingData);

    const booking = await Booking.create(bookingData);

    return NextResponse.json(
      { message: "Booking added successfully", bookingId: booking._id },

      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to add booking" },
      { status: 500 }
    );
  }
}
