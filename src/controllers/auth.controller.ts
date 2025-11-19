import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export const registerUser = async (
  fullname: string,
  email: string,
  password: string,
  phoneNum: string,
  role?: string
) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    fullname,
    email,
    password: hashedPassword,
    phoneNum,
    role: role || "user",
  });

  await newUser.save();

  return newUser;
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Invalid Credentials");
  }

  const compare = await bcrypt.compare(password, user.password);

  if (!compare) {
    throw new Error("Invalid Credentials");
  }

  const token = jwt.sign(
    {
      userId: user._id,
      userRole: user.role,
      user: user,
    },
    process.env.JWT_SECRET_KEY!,
    {
      expiresIn: "1d",
    }
  );

  return { user, token };
};
