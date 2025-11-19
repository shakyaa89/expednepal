import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { loginUser } from "@/controllers/auth.controller";

export async function POST(req: NextRequest) {
  await connectDB();
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password required" },
        { status: 400 }
      );
    }

    const { user, token } = await loginUser(email, password);

    const response = NextResponse.json({
      message: "Login successful",
      status: 200,
      user,
    });

    response.cookies.set("jwtToken", token, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return response;
  } catch (err: any) {
    if (err.message === "Invalid Credentials") {
      return NextResponse.json(
        { message: err.message },
        {
          status: 401,
        }
      );
    }
    console.log(err);
    return NextResponse.json(
      { message: "Server error" },
      {
        status: 500,
      }
    );
  }
}
