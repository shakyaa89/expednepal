import { registerUser } from "@/controllers/auth.controller";
import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await connectDB();

  try {
    const { fullname, email, password, phoneNum, userLocation } =
      await req.json();

    if (!fullname || !email || !password || !phoneNum || !userLocation) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const user = await registerUser(
      fullname,
      email,
      password,
      phoneNum,
      userLocation
    );

    return NextResponse.json({
      message: "User Registered Successfully",
      status: 201,
      user,
    });
  } catch (err: any) {
    if (err.message) {
      return NextResponse.json({ message: err.message }, { status: 409 });
    }
    console.error(err);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}
