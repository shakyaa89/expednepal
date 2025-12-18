import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Booking from "@/models/booking.model";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    // Map client fields to schema fields
    const {
      expeditionId,
      expeditionTitle,
      fullName,
      email,
      phone,
      country,
      numberOfPeople,
      preferredDate,
      experienceLevel,
      specialRequests,
      emergencyContactName,
      emergencyContactPhone,
      dietaryRestrictions,
      medicalConditions,
      agreeToTerms,
    } = body;

    // Validate required fields
    if (
      numberOfPeople == null ||
      !preferredDate ||
      !experienceLevel ||
      !emergencyContactName ||
      !emergencyContactPhone ||
      agreeToTerms !== true
    ) {
      return NextResponse.json(
        { success: false, error: "Missing required booking fields" },
        { status: 400 }
      );
    }

    const bookingData = {
      expeditionId: expeditionId || null,
      expeditionTitle: expeditionTitle || null,
      fullName: fullName || null,
      email: email || null,
      phone: phone || null,
      country: country || null,
      numOfPeople: numberOfPeople,
      startDate: preferredDate,
      experienceLevel,
      specialRequests: specialRequests || "",
      emergencyContactName,
      emergencyContactNumber: emergencyContactPhone,
      dietaryRestrictions: dietaryRestrictions || "",
      medicalConditions: medicalConditions || "",
      agreeToTerms: Boolean(agreeToTerms),
    };

    const booking = await Booking.create(bookingData);

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
