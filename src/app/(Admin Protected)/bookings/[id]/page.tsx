"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Check,
  X,
  Clock,
  Loader2,
  ArrowLeft,
  Edit,
  User,
  MapPin,
  Calendar,
  Users,
  Activity,
  AlertCircle,
  Phone,
  Utensils,
} from "lucide-react";
import Link from "next/link";
import { Booking } from "@/interfaces/expedition";

export default function BookingDetailsPage() {
  const { id } = useParams() as { id?: string };
  const router = useRouter();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Fetch booking
  useEffect(() => {
    if (!id) return;
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`/api/bookings/${id}`);
        setBooking(res.data?.data || null);
      } catch {
        toast.error("Failed to load booking");
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id]);

  // Approve booking
  const approveBooking = async () => {
    if (!id) return;
    setActionLoading("approve");
    try {
      const res = await axios.put(`/api/bookings/${id}/approve`);
      toast.success(res.data?.message || "Booking approved");
      setBooking((b) => b && { ...b, status: "approved" });
    } catch {
      toast.error("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  // Decline booking
  const declineBooking = async () => {
    if (!id) return;
    setActionLoading("decline");
    try {
      const res = await axios.put(`/api/bookings/${id}/decline`);
      toast.success(res.data?.message || "Booking declined");
      setBooking((b) => b && { ...b, status: "declined" });
    } catch {
      toast.error("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  // Set pending booking
  const setPendingBooking = async () => {
    if (!id) return;
    setActionLoading("pending");
    try {
      const res = await axios.put(`/api/bookings/${id}/pending`);
      toast.success(res.data?.message || "Booking set to pending");
      setBooking((b) => b && { ...b, status: "pending" });
    } catch {
      toast.error("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 border-green-200";
      case "declined":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-amber-100 text-amber-800 border-amber-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2
            className="animate-spin mx-auto mb-4 text-blue-600"
            size={40}
          />
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Booking not found
          </h2>
          <p className="text-gray-600 mb-6">
            The booking you're looking for doesn't exist.
          </p>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="text-gray-700" size={20} />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Booking Details
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Booking ID: {booking._id?.slice(-8) || "N/A"}
                </p>
              </div>
            </div>
            <Link
              href={`/bookings/${booking._id}/edit`}
              className="px-4 py-2 border border-gray-300 rounded-lg inline-flex items-center gap-2 hover:bg-gray-50 transition-colors font-medium text-gray-700"
            >
              <Edit size={18} />
              Edit Booking
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b">
                Booking Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-200 rounded-lg">
                      <User className="text-black" size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">
                        Customer
                      </div>
                      <div className="font-semibold text-gray-900 mt-1">
                        {booking.user?.fullname || "Not specified"}
                      </div>
                      <div className="text-sm text-gray-600 mt-0.5">
                        {booking.user?.email || "No email provided"}
                      </div>
                      <div className="text-sm text-gray-600 mt-0.5">
                        {booking.user?.phoneNum || "No email provided"}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-200 rounded-lg">
                      <MapPin className="text-black" size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">
                        Expedition
                      </div>
                      <div className="font-semibold text-gray-900 mt-1">
                        {booking.expedition?.title || "Not specified"}
                      </div>
                      <div className="text-sm text-gray-600 mt-0.5">
                        {booking.expedition?.location ||
                          "Location not available"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b">
                Trip Details
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-200 rounded-lg">
                    <Calendar className="text-black" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-500">
                      Start Date
                    </div>
                    <div className="font-semibold text-gray-900 mt-1">
                      {booking.startDate || "Not set"}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-200 rounded-lg">
                    <Users className="text-black" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-500">
                      Participants
                    </div>
                    <div className="font-semibold text-gray-900 mt-1">
                      {booking.numOfPeople ?? "Not specified"}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-200 rounded-lg">
                    <Activity className="text-black" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-500">
                      Experience
                    </div>
                    <div className="font-semibold text-gray-900 mt-1">
                      {booking.experienceLevel || "Not specified"}
                    </div>
                  </div>
                </div>
              </div>

              {booking.specialRequests && (
                <div className="mt-6 pt-6 border-t">
                  <div className="text-sm font-medium text-gray-500 mb-2">
                    Special Requests
                  </div>
                  <div className="text-gray-900 bg-gray-50 rounded-lg p-4">
                    {booking.specialRequests}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b">
                Emergency & Medical Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-200 rounded-lg">
                      <Phone className="text-black" size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">
                        Emergency Contact
                      </div>
                      <div className="font-semibold text-gray-900 mt-1">
                        {booking.emergencyContactName || "Not provided"}
                      </div>
                      <div className="text-sm text-gray-600 mt-0.5">
                        {booking.emergencyContactNumber || "No phone number"}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-200 rounded-lg">
                      <Utensils className="text-black" size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">
                        Dietary & Medical
                      </div>
                      <div className="font-medium text-gray-900 mt-1">
                        {booking.dietaryRestrictions ||
                          "No dietary restrictions"}
                      </div>
                      <div className="text-sm text-gray-600 mt-0.5">
                        {booking.medicalConditions || "No medical conditions"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Status & Actions
              </h2>

              <div className="mb-6">
                <div className="text-sm font-medium text-gray-500 mb-2">
                  Current Status
                </div>
                <div
                  className={`px-4 py-3 rounded-lg border-2 font-semibold text-center capitalize ${getStatusColor(
                    booking.status || "pending"
                  )}`}
                >
                  {booking.status || "pending"}
                </div>
              </div>

              <div className="space-y-3">
                {booking.status !== "approved" && (
                  <button
                    onClick={approveBooking}
                    disabled={!!actionLoading}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg inline-flex items-center justify-center gap-2 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
                  >
                    {actionLoading === "approve" ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <Check size={18} />
                    )}
                    Approve Booking
                  </button>
                )}
                {booking.status !== "declined" && (
                  <button
                    onClick={declineBooking}
                    disabled={!!actionLoading}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg inline-flex items-center justify-center gap-2 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
                  >
                    {actionLoading === "decline" ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <X size={18} />
                    )}
                    Decline Booking
                  </button>
                )}
                {booking.status !== "pending" && (
                  <button
                    onClick={setPendingBooking}
                    disabled={!!actionLoading}
                    className="w-full px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg inline-flex items-center justify-center gap-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {actionLoading === "pending" ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <Clock size={18} />
                    )}
                    Set as Pending
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
