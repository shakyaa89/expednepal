import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const tokenRaw = cookieStore.get("jwtToken");
  const token = tokenRaw?.value;

  const decodedToken = jwt.decode(token!);

  console.log(decodedToken);

  if (token) redirect("/");

  return <>{children}</>;
}
