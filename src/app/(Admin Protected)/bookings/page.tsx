"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Edit, Check, X, Clock, Loader2 } from "lucide-react";
import { Booking } from "@/interfaces/expedition";
import toast from "react-hot-toast";

export default function Page() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
    setIsApproving(true);
    try {
      const response = await axios.put(`/api/bookings/${id}/approve`);
      toast.success(response?.data?.message);
      fetchBookings();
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
      fetchBookings();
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
      fetchBookings();
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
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
            {/* Desktop Table */}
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

            {/* Mobile Cards */}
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
