"use client";
import { Expedition, User } from "@/interfaces/expedition";
import axios from "axios";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);

  const [loading, setLoading] = useState(true);

  async function fetchUsers() {
    try {
      const response = await axios.get("/api/users");
      setUsers(response?.data?.users);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center text-xl mt-40">
        <Loader2 size={25} className="animate-spin mr-2" />
        Loading...
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">Manage Users</h1>
      </div>

      <div className="bg-white rounded shadow-sm p-2 sm:p-4 overflow-x-auto">
        <table className="w-full min-w-[900px] text-center">
          <thead>
            <tr className="text-xs sm:text-sm text-gray-600 border-b">
              <th className="py-2">Full Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Phone Number</th>
              <th className="py-2">Location</th>
              {/* <th className="py-2">Actions</th> */}
            </tr>
          </thead>
          <tbody>
            {users.map((e) => (
              <tr
                key={e._id}
                className="border-b border-black/20 last:border-b-0 text-sm"
              >
                <td className="py-3">{e.fullname}</td>
                <td className="py-3">{e.email}</td>
                <td className="py-3">{e.phoneNum}</td>
                <td className="py-3">{e.userLocation || "-"}</td>
                {/* <td className="py-3">
                  <div className="flex justify-center flex-col sm:flex-row gap-2">
                    <button className="px-3 py-1 bg-red-100 text-red-800 rounded text-xs sm:text-sm">
                      Delete
                    </button>
                  </div>
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
