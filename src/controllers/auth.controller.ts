import User from "@/models/user.model";
import bcrypt from "bcryptjs";

export const registerUser = async (
  fullname: string,
  email: string,
  password: string,
  phoneNum: string,
  userLocation: string,
  role?: string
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
  });

  await newUser.save();

  return newUser;
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });

  if (!user) return null;

  const compare = await bcrypt.compare(password, user.password);

  if (!compare) return null;

  // const token = jwt.sign(
  //   {
  //     userId: user._id,
  //     userRole: user.role,
  //     user: user,
  //   },
  //   process.env.JWT_SECRET_KEY!,
  //   {
  //     expiresIn: "1d",
  //   }
  // );

  console.log(user);

  return { user };
};
