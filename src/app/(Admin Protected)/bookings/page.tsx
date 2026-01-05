"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Edit, Check, X, Clock, Loader2, Eye } from "lucide-react";
import { Booking } from "@/interfaces/expedition";
import toast from "react-hot-toast";

export default function Page() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [actionLoading, setActionLoading] = useState<
    Record<string, string | null>
  >({});

  const [isApproving, setIsApproving] = useState<boolean>(false);
  const [isDeclining, setIsDeclining] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/bookings");
      setBookings(res.data?.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleApprove = async (id: string) => {
    setActionLoading((p) => ({ ...p, [id]: "approve" }));
    try {
      const res = await axios.put(`/api/bookings/${id}/approve`);
      toast.success(res?.data?.message);
      fetchBookings();
    } finally {
      setActionLoading((p) => ({ ...p, [id]: null }));
    }
  };

  const handleDecline = async (id: string) => {
    setActionLoading((p) => ({ ...p, [id]: "decline" }));
    try {
      const res = await axios.put(`/api/bookings/${id}/decline`);
      toast.success(res?.data?.message);
      fetchBookings();
    } finally {
      setActionLoading((p) => ({ ...p, [id]: null }));
    }
  };

  const handlePending = async (id: string) => {
    setActionLoading((p) => ({ ...p, [id]: "pending" }));
    try {
      const res = await axios.put(`/api/bookings/${id}/pending`);
      toast.success(res?.data?.message);
      fetchBookings();
    } finally {
      setActionLoading((p) => ({ ...p, [id]: null }));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Recent Bookings</h1>
        <button onClick={fetchBookings} className="px-5 py-2 border rounded">
          Refresh
        </button>
      </div>

      <div className="bg-white rounded shadow-sm p-4">
        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="py-12 text-center text-red-500">{error}</div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            No bookings found
          </div>
        ) : (
          <>
            <div className="overflow-x-auto hidden md:block">
              <table className="w-full text-center">
                <thead>
                  <tr className="text-sm text-gray-600 border-b">
                    <th className="py-2">Date</th>
                    <th className="py-2">Name</th>
                    <th className="py-2">Expedition</th>
                    <th className="py-2">People</th>
                    <th className="py-2">Contact</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr
                      key={b._id}
                      className="border-b border-black/20 last:border-b-0 text-sm"
                    >
                      <td className="py-3 text-center">{b.startDate || "-"}</td>
                      <td className="py-3 text-center">
                        {b.user?.fullname || "-"}
                      </td>
                      <td className="py-3 text-center">
                        {b.expedition?.title || "-"}
                      </td>
                      <td className="py-3 text-center">
                        {b.numOfPeople ?? "-"}
                      </td>
                      <td className="py-3 text-center">
                        {b.user?.phoneNum || b.email || "-"}
                      </td>
                      <td className="py-3 text-center capitalize">
                        {(b.status || "pending").toString()}
                      </td>
                      <td className="py-3 text-center">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/bookings/${b._id}`}
                            title="View Details"
                            className="p-2 rounded-md text-[#144736] hover:bg-gray-100"
                          >
                            <Eye size={16} />
                          </Link>
                          {b.status !== "approved" && (
                            <button
                              title="Approve"
                              onClick={() => handleApprove(b?._id)}
                              className="p-2 rounded-md bg-green-600 text-white hover:bg-green-700"
                            >
                              {actionLoading[b._id] === "approve" ? (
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
                              {actionLoading[b._id] === "decline" ? (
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
                              className="p-2 rounded-md bg-white text-gray-800 hover:bg-gray-200 border border-gray-800"
                            >
                              {actionLoading[b._id] === "pending" ? (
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

            <div className="md:hidden space-y-4">
              {bookings.map((b) => (
                <div
                  key={b._id}
                  className="border rounded p-4 shadow-sm flex flex-col gap-2"
                >
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Date:</span>
                    <span className="text-center">{b.startDate || "-"}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Name:</span>
                    <span className="text-center">
                      {b.user?.fullname || "-"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Expedition:</span>
                    <span className="text-center">
                      {b.expedition?.title || "-"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>People:</span>
                    <span className="text-center">{b.numOfPeople ?? "-"}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Contact:</span>
                    <span className="text-center">
                      {b.user?.phoneNum || b.email || "-"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Status:</span>
                    <span className="text-center capitalize">
                      {b.status || "Pending"}
                    </span>
                  </div>
                  <div className="flex justify-end mt-2">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/bookings/${b._id}`}
                        title="Edit"
                        className="p-2 rounded-md text-[#144736] hover:bg-gray-100"
                      >
                        <Eye size={16} />
                      </Link>
                      {b.status !== "approved" && (
                        <button
                          title="Approve"
                          onClick={() => handleApprove(b?._id)}
                          className="p-2 rounded-md bg-green-600 text-white hover:bg-green-700"
                        >
                          {actionLoading[b._id] === "approve" ? (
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
                          {actionLoading[b._id] === "decline" ? (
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
                          {actionLoading[b._id] === "pending" ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Clock size={16} />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
