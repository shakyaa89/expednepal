"use client";

import axios from "axios";
import {
  Mail,
  MapPin,
  Edit3,
  Phone,
  Mountain,
  Calendar as CalendarIcon,
  Users,
  Clock,
  MapPinIcon,
  TrendingUp,
  Loader2,
} from "lucide-react";
import { Expedition } from "@/interfaces/expedition";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { data: session } = useSession();
  const useableUser = (session as any)?.user;
  const [fetchedUser, setFetchedUser] = useState(null) as any;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [expeditions, setExpeditions] = useState<Expedition[]>([]);
  const [recommendedExpeditions, setRecommendedExpeditions] = useState<
    Expedition[]
  >([]);
  const [recommendationsLoading, setRecommendationsLoading] = useState(false);

  const userId = useableUser?.id;

  const fetchUserBookings = async () => {
    try {
      const response = await axios.get(`/api/bookings/user/${userId}`);
      console.log(response?.data?.bookings);
      setBookings(response?.data?.bookings || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/users/${userId}`);
      setFetchedUser(response?.data?.user);
    } catch (error) {
      console.error("Error fetching user:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchExpeditions = async () => {
    try {
      const response = await axios.get("/api/expeditions");
      setExpeditions(response?.data?.data || []);
      return response?.data?.data || [];
    } catch (error) {
      console.error("Error fetching expeditions:", error);
      return [];
    }
  };

  const buildRecommendations = (
    allExpeditions: Expedition[],
    currentBookings: any[],
  ) => {
    if (!currentBookings?.length || !allExpeditions?.length) {
      setRecommendedExpeditions([]);
      return;
    }

    const bookedExpeditions = currentBookings
      .map((booking) => booking?.expedition)
      .filter(Boolean);

    const bookedIds = new Set(
      bookedExpeditions.map((exp: Expedition) => exp?._id).filter(Boolean),
    );

    const preferredLocations = new Set(
      bookedExpeditions
        .map((exp: Expedition) => exp?.location?.toLowerCase())
        .filter(Boolean),
    );

    const preferredDifficulties = new Set(
      bookedExpeditions
        .map((exp: Expedition) => exp?.difficulty?.toLowerCase())
        .filter(Boolean),
    );

    const preferredBudgets = new Set(
      bookedExpeditions
        .map((exp: Expedition) => exp?.budget?.toLowerCase())
        .filter(Boolean),
    );

    const scored = allExpeditions
      .filter((expedition) => !bookedIds.has(expedition?._id))
      .map((expedition) => {
        let score = 0;
        if (
          expedition?.location &&
          preferredLocations.has(expedition.location.toLowerCase())
        ) {
          score += 2;
        }
        if (
          expedition?.difficulty &&
          preferredDifficulties.has(expedition.difficulty.toLowerCase())
        ) {
          score += 2;
        }
        if (
          expedition?.budget &&
          preferredBudgets.has(expedition.budget.toLowerCase())
        ) {
          score += 1;
        }
        return { expedition, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.expedition);

    if (scored.length > 0) {
      setRecommendedExpeditions(scored);
      return;
    }

    const fallback = allExpeditions
      .filter((expedition) => !bookedIds.has(expedition?._id))
      .slice(0, 6);
    setRecommendedExpeditions(fallback);
  };

  useEffect(() => {
    if (useableUser) {
      fetchUser();
      fetchUserBookings();
    }

    console.log(bookings);
  }, [useableUser]);

  useEffect(() => {
    const prepareRecommendations = async () => {
      if (!bookings?.length) {
        setRecommendedExpeditions([]);
        return;
      }

      setRecommendationsLoading(true);
      try {
        const allExpeditions = expeditions.length
          ? expeditions
          : await fetchExpeditions();
        buildRecommendations(allExpeditions, bookings);
      } finally {
        setRecommendationsLoading(false);
      }
    };

    prepareRecommendations();
  }, [bookings]);

  const handleCancel = async (id: string) => {
    setCancelling(true);
    try {
      const res = await axios.put(`/api/bookings/${id}/cancel`);
      toast.success(res?.data?.message);
      fetchUserBookings();
    } finally {
      setCancelling(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-yellow-500 text-white";
      case "declined":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "text-green-600";
      case "moderate":
        return "text-yellow-600";
      case "challenging":
      case "hard":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#E7EDE9] pt-10 pb-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg transition-all">
          {loading === true ? (
            <div className="flex gap-2 items-center w-full justify-center p-20">
              <Loader2 className="animate-spin" />
              Loading...
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-lg ring-4 ring-[#144736] ring-opacity-10 bg-[#144736] flex items-center justify-center text-white text-5xl font-bold">
                {fetchedUser?.fullname?.[0]?.toUpperCase() || "U"}
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{ color: "#144736" }}
                >
                  {fetchedUser?.fullname}
                </h1>

                <div
                  className="space-y-2 text-base md:text-lg opacity-90"
                  style={{ color: "#144736" }}
                >
                  <p className="flex items-center gap-2 justify-center md:justify-start">
                    <Mail className="w-5 h-5 shrink-0" />
                    <span className="break-all">{fetchedUser?.email}</span>
                  </p>

                  <p className="flex items-center gap-2 justify-center md:justify-start">
                    <MapPin className="w-5 h-5 shrink-0" />{" "}
                    {fetchedUser?.userLocation}
                  </p>

                  {fetchedUser?.phoneNum && (
                    <p className="flex items-center gap-2 justify-center md:justify-start">
                      <Phone className="w-5 h-5 shrink-0" />{" "}
                      {fetchedUser?.phoneNum}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <Link
                    href="/profile/edit"
                    className="inline-flex items-center gap-2 px-6 md:px-8 py-3 bg-[#144736] text-white rounded-full font-semibold hover:opacity-90 transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Profile
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* My Expeditions Section */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg">
          <div className="flex items-center justify-between mb-8">
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{ color: "#144736" }}
            >
              My Expeditions
            </h2>
            <Mountain className="w-8 h-8" style={{ color: "#144736" }} />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#144736] border-r-transparent"></div>
              <p className="mt-4 text-[#144736] opacity-70">
                Loading your expeditions...
              </p>
            </div>
          ) : bookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookings.map((booking: any) => (
                <div
                  key={booking._id}
                  className="bg-[#E7EDE9] rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
                >
                  <div className="relative h-48 overflow-hidden bg-linear-to-br from-[#144736] to-[#2a6b4f]">
                    {booking.expedition?.images?.[0] ? (
                      <img
                        src={booking.expedition.images[0]}
                        alt={booking.expedition.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Mountain className="w-16 h-16 text-white opacity-50" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          booking.status,
                        )}`}
                      >
                        {booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3
                      className="text-xl font-bold mb-3 line-clamp-2"
                      style={{ color: "#144736" }}
                    >
                      {booking.expedition?.title || "Expedition"}
                    </h3>

                    <div
                      className="space-y-2 text-sm"
                      style={{ color: "#144736" }}
                    >
                      <p className="flex items-center gap-2 opacity-80">
                        <CalendarIcon className="w-4 h-4 shrink-0" />
                        <span>
                          {new Date(booking.startDate).toLocaleDateString(
                            "en-US",
                            { year: "numeric", month: "long", day: "numeric" },
                          )}
                        </span>
                      </p>

                      <p className="flex items-center gap-2 opacity-80">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{booking.expedition?.duration || "N/A"}</span>
                      </p>

                      <p className="flex items-center gap-2 opacity-80">
                        <Users className="w-4 h-4 shrink-0" />
                        <span>
                          {booking.numOfPeople}{" "}
                          {booking.numOfPeople === 1 ? "Person" : "People"}
                        </span>
                      </p>

                      <p className="flex items-center gap-2 opacity-80">
                        <MapPinIcon className="w-4 h-4 shrink-0" />
                        <span>{booking.expedition?.location || "N/A"}</span>
                      </p>

                      <p className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 shrink-0" />
                        <span
                          className={`font-semibold ${getDifficultyColor(
                            booking.expedition?.difficulty,
                          )}`}
                        >
                          {booking.expedition?.difficulty || "N/A"}
                        </span>
                      </p>

                      {booking.experienceLevel && (
                        <div className="pt-2 border-t border-[#144736] border-opacity-20">
                          <p className="text-xs opacity-70">
                            Experience Level:{" "}
                            <span className="font-semibold">
                              {booking.experienceLevel}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/booking/${booking?._id}`}
                      className="mt-4 block w-full text-center px-4 py-2 bg-[#144736] text-white rounded-lg font-semibold hover:opacity-90 transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Mountain
                className="w-16 h-16 mx-auto mb-4 opacity-30"
                style={{ color: "#144736" }}
              />
              <p className="text-xl mb-2" style={{ color: "#144736" }}>
                No expeditions yet
              </p>
              <p
                className="text-sm opacity-70 mb-6"
                style={{ color: "#144736" }}
              >
                Start your adventure by booking an expedition
              </p>
              <Link
                href="/expeditions"
                className="inline-block px-6 py-3 bg-[#144736] text-white rounded-full font-semibold hover:opacity-90 transition-all"
              >
                Browse Expeditions
              </Link>
            </div>
          )}
        </div>

        {/* Recommended Expeditions */}
        {bookings.length > 0 && (
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <h2
                className="text-2xl md:text-3xl font-bold"
                style={{ color: "#144736" }}
              >
                Recommended For You
              </h2>
              <TrendingUp className="w-8 h-8" style={{ color: "#144736" }} />
            </div>

            {recommendationsLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#144736] border-r-transparent"></div>
                <p className="mt-4 text-[#144736] opacity-70">
                  Finding similar expeditions...
                </p>
              </div>
            ) : recommendedExpeditions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedExpeditions.map((expedition) => (
                  <Link
                    key={expedition._id}
                    href={`/expeditions/${expedition._id}`}
                    className="bg-[#E7EDE9] rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
                  >
                    <div className="relative h-48 overflow-hidden bg-linear-to-br from-[#144736] to-[#2a6b4f]">
                      {expedition.images?.[0] ? (
                        <img
                          src={expedition.images[0]}
                          alt={expedition.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Mountain className="w-16 h-16 text-white opacity-50" />
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h3
                        className="text-xl font-bold mb-3 line-clamp-2"
                        style={{ color: "#144736" }}
                      >
                        {expedition.title}
                      </h3>

                      <div
                        className="space-y-2 text-sm"
                        style={{ color: "#144736" }}
                      >
                        <p className="flex items-center gap-2 opacity-80">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>{expedition.duration}</span>
                        </p>

                        <p className="flex items-center gap-2 opacity-80">
                          <MapPinIcon className="w-4 h-4 shrink-0" />
                          <span>{expedition.location}</span>
                        </p>

                        <p className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 shrink-0" />
                          <span
                            className={`font-semibold ${getDifficultyColor(
                              expedition.difficulty,
                            )}`}
                          >
                            {expedition.difficulty}
                          </span>
                        </p>
                      </div>

                      <div className="mt-4 block w-full text-center px-4 py-2 bg-[#144736] text-white rounded-lg font-semibold hover:opacity-90 transition-all">
                        View Expedition
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Mountain
                  className="w-16 h-16 mx-auto mb-4 opacity-30"
                  style={{ color: "#144736" }}
                />
                <p className="text-xl mb-2" style={{ color: "#144736" }}>
                  No recommendations yet
                </p>
                <p
                  className="text-sm opacity-70 mb-6"
                  style={{ color: "#144736" }}
                >
                  Explore more expeditions to get tailored suggestions
                </p>
                <Link
                  href="/expeditions"
                  className="inline-block px-6 py-3 bg-[#144736] text-white rounded-full font-semibold hover:opacity-90 transition-all"
                >
                  Browse Expeditions
                </Link>
              </div>
            )}
          </div>
        )}

        {/* CTA */}
        <div className="rounded-3xl p-12 text-center bg-[#144736] shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready for Your Next Journey?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white opacity-90">
            Explore new destinations crafted just for adventurous spirits
          </p>
          <Link
            href="/expeditions"
            className="inline-block px-10 py-4 rounded-full text-white text-lg font-semibold border-2 border-white hover:bg-[#E7EDE9] hover:text-[#144736] transition-all"
          >
            Browse Expeditions
          </Link>
        </div>
      </div>
    </div>
  );
}
