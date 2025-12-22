"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Booking, Expedition } from "@/interfaces/expedition";
import toast from "react-hot-toast";
import { Check, Clock, Edit, Loader2, X } from "lucide-react";

export default function Page() {
  const [recentExpeditions, setExpeditions] = useState<Expedition[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);

  const [loading, setLoading] = useState(false);

  const [isApproving, setIsApproving] = useState<boolean>(false);
  const [isDeclining, setIsDeclining] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);

  const stats = [
    { id: 1, label: "Total Expeditions", value: recentExpeditions.length },
    { id: 2, label: "Total Bookings", value: 312 },
    { id: 3, label: "Revenue (USD)", value: "$42,800" },
    { id: 4, label: "Active Users", value: 128 },
  ];

  async function fetchDashboardData() {
    setLoading(true);
    try {
      const bookingResponse = await axios.get("/api/bookings");

      const recentBookingsThree = bookingResponse.data?.data.slice(-3);
      setRecentBookings(recentBookingsThree);

      const expeditionResponse = await axios.get("/api/expeditions");

      const recent = expeditionResponse?.data?.data.slice(-3);
      setExpeditions(recent);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleApprove = async (id: string) => {
    setIsApproving(true);
    try {
      const response = await axios.put(`/api/bookings/${id}/approve`);
      toast.success(response?.data?.message);
      fetchDashboardData();
    } catch (err) {
      console.error(err);
    } finally {
      setIsApproving(false);
    }
  };

  const handleDecline = async (id: string) => {
    setIsDeclining(true);
    try {
      const response = await axios.put(`/api/bookings/${id}/decline`);
      toast.success(response?.data?.message);
      fetchDashboardData();
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeclining(false);
    }
  };

  const handlePending = async (id: string) => {
    setIsPending(true);
    try {
      const response = await axios.put(`/api/bookings/${id}/pending`);
      toast.success(response?.data?.message);
      fetchDashboardData();
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3 sm:gap-0">
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Admin Dashboard
          </h1>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="px-3 sm:px-4 py-2 border border-[#144736] text-[#144736] rounded font-medium bg-transparent text-sm sm:text-base"
            >
              View Site
            </Link>

            <Link
              href="/addexpedition"
              className="px-3 sm:px-4 py-2 bg-[#144736] text-white rounded font-medium text-sm sm:text-base"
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
              <p className="mt-2 text-xl sm:text-2xl font-semibold text-[#144736]">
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
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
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
          <div className="lg:col-span-2 bg-white rounded shadow-sm p-4 overflow-x-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-2">
              <h2 className="text-lg font-semibold">Recent Bookings</h2>
              <div className="text-sm text-gray-500">Showing last 3</div>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[600px] text-center text-sm sm:text-base">
                <thead>
                  <tr className="text-gray-600 border-b">
                    <th className="py-2 px-2">Name</th>
                    <th className="py-2 px-2">Expedition</th>
                    <th className="py-2 px-2">Amount</th>
                    <th className="py-2 px-2">Status</th>
                    <th className="py-2 px-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b) => (
                    <tr key={b._id} className="border-b last:border-b-0">
                      <td className="py-2 px-2">{b.user?.fullname}</td>
                      <td className="py-2 px-2">{b.expedition?.title}</td>
                      <td className="py-2 px-2">${b.expedition?.price}</td>
                      <td className="py-2 px-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs sm:text-sm capitalize ${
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
                      <td className="py-2 px-2">
                        <div className="flex justify-center flex-wrap gap-2">
                          <button
                            title="Edit"
                            className="p-2 rounded-md text-[#144736] hover:bg-gray-100"
                          >
                            <Edit size={16} />
                          </button>

                          {b.status !== "approved" && (
                            <button
                              title="Approve"
                              onClick={() => handleApprove(b?._id)}
                              className="p-2 rounded-md bg-green-600 text-white hover:bg-green-700"
                            >
                              {isApproving ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <Check size={16} />
                              )}
                            </button>
                          )}

                          {b.status !== "declined" && (
                            <button
                              title="Decline"
                              onClick={() => handleDecline(b?._id)}
                              className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                            >
                              {isDeclining ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <X size={16} />
                              )}
                            </button>
                          )}

                          {b.status !== "pending" && (
                            <button
                              title="Pending"
                              onClick={() => handlePending(b?._id)}
                              className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                            >
                              {isPending ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <Clock size={16} />
                              )}
                            </button>
                          )}
                        </div>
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
              className="px-3 sm:px-4 py-2 bg-[#144736] text-white rounded text-sm sm:text-base"
            >
              Add Expedition
            </Link>
            <Link
              href="/expeditionslist"
              className="px-3 sm:px-4 py-2 border border-[#144736] text-[#144736] rounded text-sm sm:text-base"
            >
              Manage Expeditions
            </Link>
            <Link
              href="/"
              className="px-3 sm:px-4 py-2 border border-[#144736] text-[#144736] rounded text-sm sm:text-base"
            >
              View Reports
            </Link>
            <Link
              href="/"
              className="px-3 sm:px-4 py-2 border border-[#144736] text-[#144736] rounded text-sm sm:text-base"
            >
              User Management
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
