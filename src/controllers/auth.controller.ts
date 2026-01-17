import User from "@/models/user.model";
import bcrypt from "bcryptjs";

export const registerUser = async (
  fullname: string,
  email: string,
  password: string,
  phoneNum: string,
  userLocation: string,
  role?: string,
) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User with this email is already registered!");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    fullname,
    email,
    password: hashedPassword,
    phoneNum,
    userLocation,
    role: role || "user",
    hasOnboarded: false,
  });

  await newUser.save();

  return newUser;
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });

  if (!user) return null;

  const compare = await bcrypt.compare(password, user.password);

  if (!compare) return null;

  console.log(user);

  return { user };
};

export const updateUser = async (
  id: string,
  updates: {
    fullname?: string;
    email?: string;
    phoneNum?: string;
    userLocation?: string;
    currentPassword?: string;
    newPassword?: string;
    hasOnboarded?: boolean;
    preferences?: {
      experienceLevel?: string;
      preferredDurationDays?: number;
      budget?: string;
      location?: string;
      fitnessLevel?: string;
    };
  },
) => {
  const user = await User.findById(id);

  if (!user) throw new Error("User not found");

  if (updates.email && updates.email !== user.email) {
    const existing = await User.findOne({ email: updates.email });
    if (existing && existing._id.toString() !== id) {
      throw new Error("Email already in use");
    }
    user.email = updates.email;
  }

  if (updates.fullname) user.fullname = updates.fullname;
  if (updates.phoneNum) user.phoneNum = updates.phoneNum;
  if (updates.userLocation) user.userLocation = updates.userLocation;
  if (typeof updates.hasOnboarded === "boolean") {
    user.hasOnboarded = updates.hasOnboarded;
  }
  if (updates.preferences) {
    user.preferences = {
      ...user.preferences,
      ...updates.preferences,
    } as any;
  }

  // Handle password change: require currentPassword to match
  if (updates.newPassword) {
    if (!updates.currentPassword) {
      throw new Error("Current password is required to set a new password");
    }

    const match = await bcrypt.compare(updates.currentPassword, user.password);
    if (!match) throw new Error("Current password is incorrect");

    const hashed = await bcrypt.hash(updates.newPassword, 10);
    user.password = hashed;
  }

  await user.save();

  return user;
};
