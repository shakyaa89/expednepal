"use client";

import React from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex justify-center min-h-screen bg-[#E7EDE9] p-4 gap-4">
      <div className="mt-60 space-y-6 flex flex-col items-center">
        <h1 className="text-2xl font-semibold text-gray-800 text-center">
          You must be logged in to access this page.
        </h1>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href="/auth"
            className="px-6 py-3 bg-[#144736] text-white font-semibold rounded-full  transition-colors"
          >
            Sign In
          </Link>

          <Link
            href="/"
            className="px-6 py-3 text-gray-800 font-semibold rounded-full hover:bg-[#144736] hover:text-[#E7EDE9] border-2 border-[#144736] transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
