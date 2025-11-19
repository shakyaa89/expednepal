// app/actions/getCurrentUser.ts
"use server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

interface UserPayload {
  _id: string;
  fullname: string;
  email: string;
  phoneNum: string;
  role: "user" | "admin";
}

interface JwtPayload {
  userId: string;
  userRole: string;
  user: UserPayload;
}

export async function getUser(): Promise<UserPayload | null> {
  try {
    const tokenRaw = await cookies();
    const token = tokenRaw.get("jwtToken")?.value;
    if (!token) return null;

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY!
    ) as JwtPayload;

    return decoded.user;
  } catch (err) {
    console.error("Invalid or expired token", err);
    return null;
  }
}
