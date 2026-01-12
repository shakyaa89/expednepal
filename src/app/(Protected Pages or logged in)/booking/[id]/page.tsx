"use client";

import axios from "axios";
import {
  Loader2,
  Calendar as CalendarIcon,
  Users,
  Clock,
  MapPin,
  TrendingUp,
  AlertTriangle,
  X,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function BookingDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const userId = (session as any)?.user?.id;

  useEffect(() => {
    const fetchBooking = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const res = await axios.get(`/api/bookings/${id}`);
        setBooking(res.data.data);
      } catch (err) {
        console.error("Error fetching booking:", err);
        toast.error("Could not load booking");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handleCancel = async () => {
    if (!id) return;

    setShowCancelModal(false);
    setCancelling(true);
    try {
      const res = await axios.put(`/api/bookings/${id}/cancel`);
      toast.success(res?.data?.message || "Booking canceled");
      router.push("/profile");
    } catch (err) {
      console.error(err);
      toast.error("Unable to cancel booking");
    } finally {
      setCancelling(false);
    }
  };

  const isOwner = () => {
    if (!booking || !userId) return false;
    const bUser = booking.user?._id || booking.user?.id;
    return String(bUser) === String(userId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-yellow-500 text-white";
      case "declined":
        return "bg-red-500 text-white";
      case "canceled":
        return "bg-gray-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-[#E7EDE9] py-8 px-4">
      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCancelModal(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Cancel Booking?
                </h3>
              </div>
              <button
                onClick={() => setShowCancelModal(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <p className="text-gray-600 mb-6">
              Are you sure you want to cancel this booking? This action cannot
              be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 px-4 py-2.5 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
              >
                Keep Booking
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelling}
                className="flex-1 px-4 py-2.5 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl shadow-lg">
            <Loader2 className="animate-spin w-12 h-12 text-[#144736] mb-4" />
            <p className="text-[#144736] font-medium">
              Loading booking details...
            </p>
          </div>
        ) : !booking ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Booking Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The booking you're looking for doesn't exist or has been removed.
            </p>
            <button
              onClick={() => router.back()}
              className="px-6 py-3 bg-[#144736] text-white rounded-full font-semibold hover:opacity-90 transition-all"
            >
              Go Back
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <div className="relative h-64 md:h-80 bg-linear-to-br from-[#144736] to-[#2a6b4f]">
                {booking.expedition?.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={booking.expedition.images[0]}
                    alt="expedition"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <MapPin className="w-24 h-24 text-white opacity-50" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {booking.status.charAt(0).toUpperCase() +
                      booking.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h1 className="text-3xl md:text-4xl font-bold text-[#144736] mb-3">
                  {booking.expedition?.title || "Expedition"}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {booking.expedition?.description}
                </p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Booking Information */}
              <div className="bg-white rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-[#144736] mb-6 flex items-center gap-2">
                  <CalendarIcon className="w-6 h-6" />
                  Booking Information
                </h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-3 p-4 bg-[#E7EDE9] rounded-xl">
                    <CalendarIcon className="w-5 h-5 text-[#144736] mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Start Date
                      </p>
                      <p className="text-[#144736] font-semibold text-lg">
                        {new Date(booking.startDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-[#E7EDE9] rounded-xl">
                    <Users className="w-5 h-5 text-[#144736] mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Number of People
                      </p>
                      <p className="text-[#144736] font-semibold text-lg">
                        {booking.numOfPeople}{" "}
                        {booking.numOfPeople === 1 ? "Person" : "People"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-[#E7EDE9] rounded-xl">
                    <TrendingUp className="w-5 h-5 text-[#144736] mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Experience Level
                      </p>
                      <p className="text-[#144736] font-semibold text-lg">
                        {booking.experienceLevel}
                      </p>
                    </div>
                  </div>

                  {booking.expedition?.duration && (
                    <div className="flex items-start gap-3 p-4 bg-[#E7EDE9] rounded-xl">
                      <Clock className="w-5 h-5 text-[#144736] mt-0.5 shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Duration
                        </p>
                        <p className="text-[#144736] font-semibold text-lg">
                          {booking.expedition.duration}
                        </p>
                      </div>
                    </div>
                  )}

                  {booking.expedition?.location && (
                    <div className="flex items-start gap-3 p-4 bg-[#E7EDE9] rounded-xl">
                      <MapPin className="w-5 h-5 text-[#144736] mt-0.5 shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Location
                        </p>
                        <p className="text-[#144736] font-semibold text-lg">
                          {booking.expedition.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Personal Details */}
              <div className="bg-white rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-[#144736] mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6" />
                  Personal Details
                </h2>

                <div className="space-y-5">
                  <div className="p-4 bg-[#E7EDE9] rounded-xl">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Emergency Contact
                    </p>
                    <p className="text-[#144736] font-semibold text-lg">
                      {booking.emergencyContactName}
                    </p>
                    <p className="text-gray-600 font-medium">
                      {booking.emergencyContactNumber}
                    </p>
                  </div>

                  {booking.dietaryRestrictions && (
                    <div className="p-4 bg-[#E7EDE9] rounded-xl">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Dietary Restrictions
                      </p>
                      <p className="text-[#144736] font-medium">
                        {booking.dietaryRestrictions}
                      </p>
                    </div>
                  )}

                  {booking.medicalConditions && (
                    <div className="p-4 bg-[#E7EDE9] rounded-xl">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Medical Conditions
                      </p>
                      <p className="text-[#144736] font-medium">
                        {booking.medicalConditions}
                      </p>
                    </div>
                  )}

                  {booking.specialRequests && (
                    <div className="p-4 bg-[#E7EDE9] rounded-xl">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Special Requests
                      </p>
                      <p className="text-[#144736] font-medium">
                        {booking.specialRequests}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => router.back()}
                  className="flex-1 px-6 py-3 rounded-full border-2 border-[#144736] text-[#144736] font-semibold hover:bg-[#144736] hover:text-white transition-all"
                >
                  Back to Profile
                </button>

                {isOwner() && booking.status !== "canceled" && (
                  <button
                    onClick={() => setShowCancelModal(true)}
                    disabled={cancelling}
                    className="flex-1 px-6 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {cancelling ? "Cancelling..." : "Cancel Booking"}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
