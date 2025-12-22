"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const AdminNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Mobile top bar */}
      <div className="bg-[#144736] text-white p-3 flex items-center justify-between sm:hidden">
        <h2 className="font-semibold text-lg">Admin</h2>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 p-4
          transform transition-transform duration-200
          sm:relative sm:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          z-50
        `}
      >
        <div className="mb-6 hidden sm:block">
          <h2 className="text-xl font-semibold text-[#144736]">Admin</h2>
          <p className="text-sm text-gray-600 mt-1">Manage site content</p>
        </div>

        <nav className="space-y-1">
          <Link
            href="/dashboard"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>

          <Link
            href="/expeditionslist"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
            onClick={() => setIsOpen(false)}
          >
            Expeditions List
          </Link>

          <Link
            href="/addexpedition"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
            onClick={() => setIsOpen(false)}
          >
            Add Expedition
          </Link>

          <Link
            href="/bookings"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
            onClick={() => setIsOpen(false)}
          >
            Bookings
          </Link>

          <Link
            href="/userlist"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
            onClick={() => setIsOpen(false)}
          >
            Users
          </Link>

          <Link
            href="/settings"
            className="block px-3 py-2 rounded text-[#144736] hover:bg-[#f0f6f4]"
            onClick={() => setIsOpen(false)}
          >
            Settings
          </Link>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 sm:hidden z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminNavbar;
