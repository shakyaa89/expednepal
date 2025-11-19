import { cookies } from "next/headers";
import { redirect } from "next/navigation";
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

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const tokenRaw = cookieStore.get("jwtToken");
  const token = tokenRaw?.value;

  if (!token) redirect("/");

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!) as JwtPayload;

  if (decoded.user.role !== "admin") redirect("/");

  return <>{children}</>;
}
