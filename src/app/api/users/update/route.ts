import connectDB from "@/lib/db";
import { NextResponse } from "next/server";
import { updateUser } from "@/controllers/auth.controller";

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      id,
      fullname,
      email,
      phoneNum,
      userLocation,
      currentPassword,
      newPassword,
      hasOnboarded,
      preferences,
    } = body;

    if (!id) {
      return NextResponse.json(
        { message: "User id is required" },
        { status: 400 },
      );
    }

    const updated = await updateUser(id, {
      fullname,
      email,
      phoneNum,
      userLocation,
      currentPassword,
      newPassword,
      hasOnboarded,
      preferences,
    });

    const userObj = updated.toObject ? updated.toObject() : updated;
    if (userObj.password) delete userObj.password;

    return NextResponse.json({ user: userObj });
  } catch (error: any) {
    console.log(error);
    return NextResponse.json(
      { message: error.message || "Error updating user" },
      { status: 400 },
    );
  }
}
