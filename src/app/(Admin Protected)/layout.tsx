import Link from "next/link";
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
    <div className="min-h-screen flex bg-[#f8faf9]">
      <aside className="w-64 bg-white border-r border-[#e6ece6] p-4">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#144736]">Admin</h2>
          <p className="text-sm text-gray-600 mt-1">Manage site content</p>
        </div>

        <nav className="space-y-1">
          <Link
            href="/dashboard"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
          >
            Dashboard
          </Link>
          <Link
            href="/manageexpeditions"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
          >
            Expeditions
          </Link>
          <Link
            href="/addexpedition"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
          >
            Add Expedition
          </Link>
          <Link
            href="/bookings"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
          >
            Bookings
          </Link>
          <Link
            href="/users"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
          >
            Users
          </Link>
          <Link
            href="/settings"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
          >
            Settings
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
