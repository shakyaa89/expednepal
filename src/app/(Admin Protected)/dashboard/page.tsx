"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";

interface Expedition {
  _id: number;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  price: string;
  budget: "low" | "medium" | "high";
  image: string;
}

export default function Page() {
  const [recentExpeditions, setExpeditions] = useState<Expedition[]>([]);

  const stats = [
    { id: 1, label: "Total Expeditions", value: recentExpeditions.length },
    { id: 2, label: "Total Bookings", value: 312 },
    { id: 3, label: "Revenue (USD)", value: "$42,800" },
    { id: 4, label: "Active Users", value: 128 },
  ];

  async function fetchExpedition() {
    try {
      const response = await axios.get("/api/expeditions");

      console.log(response?.data?.data);
      const recent = response?.data?.data.slice(-3);
      setExpeditions(recent);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchExpedition();
  }, []);

  const recentBookings = [
    {
      id: 1,
      name: "Alice B.",
      expedition: "Everest Base Camp",
      amount: "$1200",
      status: "Confirmed",
    },
    {
      id: 2,
      name: "Rahul K.",
      expedition: "Annapurna Circuit",
      amount: "$900",
      status: "Pending",
    },
    {
      id: 3,
      name: "Maya S.",
      expedition: "Poon Hill Trek",
      amount: "$250",
      status: "Cancelled",
    },
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 border border-[#144736] text-[#144736] rounded font-medium bg-transparent"
            >
              View Site
            </Link>

            <Link
              href="/addexpedition"
              className="px-4 py-2 bg-[#144736] text-white rounded font-medium"
            >
              Add Expedition
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((s) => (
            <div key={s.id} className="bg-white rounded shadow-sm p-4">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="mt-2 text-2xl font-semibold text-[#144736]">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Expeditions */}
          <div className="lg:col-span-1 bg-white rounded shadow-sm p-4">
            <h2 className="text-lg font-semibold mb-3">Recent Expeditions</h2>
            <ul className="space-y-3">
              {recentExpeditions.map((exp) => (
                <li
                  key={exp._id}
                  className="border border-[#e6e6e6] rounded p-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{exp.title}</h3>
                      <p className="text-sm text-gray-600">
                        {exp.duration} • {exp.difficulty}
                      </p>
                    </div>
                    <Link
                      href={`/expeditions/${exp._id}`}
                      className="text-sm text-[#144736]"
                    >
                      View
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Bookings table */}
          <div className="lg:col-span-2 bg-white rounded shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Recent Bookings</h2>
              <div className="text-sm text-gray-500">Showing last 3</div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-sm text-gray-600 border-b">
                    <th className="py-2">Name</th>
                    <th className="py-2">Expedition</th>
                    <th className="py-2">Amount</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b) => (
                    <tr key={b.id} className="text-sm border-b last:border-b-0">
                      <td className="py-3">{b.name}</td>
                      <td className="py-3">{b.expedition}</td>
                      <td className="py-3">{b.amount}</td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            b.status === "Confirmed"
                              ? "bg-green-100 text-green-800"
                              : b.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <button className="px-3 py-1 bg-[#144736] text-white rounded text-sm">
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-6 bg-white rounded shadow-sm p-4">
          <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/addexpedition"
              className="px-4 py-2 bg-[#144736] text-white rounded"
            >
              Add Expedition
            </Link>
            <Link
              href="/expeditionslist"
              className="px-4 py-2 border border-[#144736] text-[#144736] rounded"
            >
              Manage Expeditions
            </Link>
            <Link
              href="/"
              className="px-4 py-2 border border-[#144736] text-[#144736] rounded"
            >
              View Reports
            </Link>
            <Link
              href="/"
              className="px-4 py-2 border border-[#144736] text-[#144736] rounded"
            >
              User Management
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
