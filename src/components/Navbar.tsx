"use client";

import { Mountain, Menu, X, User, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
import toast from "react-hot-toast";

export default function Navbar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: session } = useSession();

  const user = (session as any)?.user;

  async function handleLogout() {
    signOut({ redirect: false }).then(() => {
      router.push("/");
      toast.success("Logged out successfully");
      setMobileMenuOpen(false);
    });
  }

  return (
    <nav className="w-full transition-all duration-300 bg-[#144736]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer">
              <Mountain className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">ExpedNepal</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-white hover:opacity-80 transition-opacity font-medium"
            >
              Home
            </Link>
            <Link
              href="/expeditions"
              className="text-white hover:opacity-80 transition-opacity font-medium"
            >
              Expeditions
            </Link>
            <Link
              href="aboutus"
              className="text-white hover:opacity-80 transition-opacity font-medium"
            >
              About
            </Link>
            <Link
              href="contactus"
              className="text-white hover:opacity-80 transition-opacity font-medium"
            >
              Contact
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {!session ? (
              <>
                <Link
                  href="/auth"
                  className="p-2 text-white hover:opacity-80 transition-opacity"
                >
                  <User className="w-5 h-5" />
                </Link>
                <button className="px-6 py-2 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#144736] transition-all font-semibold">
                  Book Now
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/profile"
                  className="p-2 text-white hover:opacity-80 transition-opacity"
                >
                  <User className="w-5 h-5" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-white hover:opacity-80 transition-opacity"
                >
                  <LogOutIcon className="w-5 h-5" />
                </button>
                {user?.role === "admin" && (
                  <Link
                    href="/dashboard"
                    className="px-6 py-2 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#144736] transition-all font-semibold"
                  >
                    Admin Dashboard
                  </Link>
                )}
              </>
            )}
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out bg-[#144736] ${
          mobileMenuOpen
            ? "max-h-200 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3 border-t border-white border-opacity-20">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white py-3 hover:opacity-80 transition-opacity font-medium"
          >
            Home
          </Link>
          <Link
            href="/expeditions"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white py-3 hover:opacity-80 transition-opacity font-medium"
          >
            Expeditions
          </Link>

          <Link
            href="/aboutus"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white py-3 hover:opacity-80 transition-opacity font-medium"
          >
            About
          </Link>
          <Link
            href="/contactus"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white py-3 hover:opacity-80 transition-opacity font-medium"
          >
            Contact
          </Link>

          <div className="pt-4 space-y-3">
            {session ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 text-white hover:opacity-80 transition-opacity"
                >
                  <User className="w-5 h-5" /> Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 text-white hover:opacity-80 transition-opacity"
                >
                  <LogOutIcon className="w-5 h-5" /> Logout
                </button>
                {user?.role === "admin" && (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#144736] transition-colors font-semibold"
                  >
                    Admin Dashboard
                  </Link>
                )}
              </>
            ) : (
              <Link
                href={"/auth"}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 text-white hover:opacity-80 transition-opacity"
              >
                <User className="w-5 h-5" />
                <span>Account</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
