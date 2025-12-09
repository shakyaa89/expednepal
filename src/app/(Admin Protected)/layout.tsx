import AdminNavbar from "@/components/AdminNavbar";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session || (session as any)?.user?.role !== "admin") {
    redirect("/noaccess");
  }

  return (
    <div className="min-h-screen flex flex-col sm:flex-row bg-[#f8faf9]">
      <AdminNavbar />
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
