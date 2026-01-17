"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Loader2,
  MapPin,
  Calendar,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { Expedition } from "@/interfaces/expedition";

const difficultyRank: Record<string, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

const fitnessRank: Record<string, number> = {
  low: 1,
  moderate: 2,
  high: 3,
};

const parseDurationDays = (duration: string) => {
  const match = duration?.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : null;
};

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const user = (session as any)?.user;

  const [expeditions, setExpeditions] = useState<Expedition[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [experienceLevel, setExperienceLevel] = useState("");
  const [daysAvailable, setDaysAvailable] = useState<number | null>(null);
  const [flexibility, setFlexibility] = useState<number | null>(null);
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [fitnessLevel, setFitnessLevel] = useState("");

  useEffect(() => {
    if (status === "authenticated" && user?.hasOnboarded) {
      router.replace("/");
    }
  }, [status, user, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    const fetchExpeditions = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/expeditions");
        setExpeditions(response.data.data || []);
      } catch (error) {
        console.error("Error fetching expeditions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExpeditions();
  }, [status]);

  useEffect(() => {
    if (!user?.preferences) return;
    if (user.preferences.experienceLevel) {
      setExperienceLevel(user.preferences.experienceLevel);
    }
    if (user.preferences.preferredDurationDays) {
      setDaysAvailable(user.preferences.preferredDurationDays);
    }
    if (user.preferences.budget) {
      setBudget(user.preferences.budget);
    }
    if (user.preferences.location) {
      setLocation(user.preferences.location);
    }
    if (user.preferences.fitnessLevel) {
      setFitnessLevel(user.preferences.fitnessLevel);
    }
  }, [user?.preferences]);

  const locations = useMemo(() => {
    const unique = new Set(
      expeditions
        .map((expedition) => expedition.location)
        .filter((value) => Boolean(value)),
    );
    return Array.from(unique);
  }, [expeditions]);

  const maxDifficulty = useMemo(() => {
    const experienceMax = difficultyRank[experienceLevel] || 3;
    const fitnessMax = fitnessRank[fitnessLevel] || 3;
    return Math.min(experienceMax, fitnessMax);
  }, [experienceLevel, fitnessLevel]);

  const isComplete =
    Boolean(experienceLevel) &&
    Boolean(fitnessLevel) &&
    Boolean(budget) &&
    Boolean(location) &&
    daysAvailable !== null &&
    flexibility !== null;

  const recommendedExpeditions = useMemo(() => {
    if (!isComplete) return [];
    const filtered = expeditions.filter((expedition) => {
      const expeditionDifficulty =
        difficultyRank[expedition.difficulty?.toLowerCase?.() || ""];
      const experienceCheck = expeditionDifficulty <= maxDifficulty;

      const budgetCheck = expedition.budget?.toLowerCase?.() === budget;

      const locationCheck = expedition.location === location;

      const durationDays = parseDurationDays(expedition.duration || "");
      const dayCheck =
        durationDays !== null &&
        daysAvailable !== null &&
        flexibility !== null &&
        Math.abs(durationDays - daysAvailable) <= flexibility;

      return experienceCheck && budgetCheck && locationCheck && dayCheck;
    });

    return filtered
      .map((expedition) => {
        const durationDays = parseDurationDays(expedition.duration || "");
        const diffScore =
          daysAvailable !== null && durationDays !== null
            ? Math.max(0, 3 - Math.abs(durationDays - daysAvailable))
            : 0;
        const budgetScore =
          expedition.budget?.toLowerCase?.() === budget ? 1 : 0;
        const locationScore = expedition.location === location ? 1 : 0;
        const experienceScore = 2;
        const fitnessScore = 2;

        return {
          expedition,
          score:
            diffScore +
            budgetScore +
            locationScore +
            experienceScore +
            fitnessScore,
        };
      })
      .sort((a, b) => b.score - a.score)
      .map((item) => item.expedition);
  }, [
    expeditions,
    experienceLevel,
    daysAvailable,
    flexibility,
    budget,
    location,
    maxDifficulty,
    fitnessLevel,
    isComplete,
  ]);

  const handleSave = async () => {
    if (!user?.id) {
      toast.error("User data unavailable. Please try again.");
      return;
    }

    if (!isComplete) {
      toast.error("Please complete all selections before saving.");
      return;
    }

    setSaving(true);
    try {
      await axios.patch("/api/users/update", {
        id: user.id,
        hasOnboarded: true,
        preferences: {
          experienceLevel,
          preferredDurationDays: daysAvailable ?? 0,
          budget,
          location,
          fitnessLevel,
        },
      });

      toast.success("Preferences saved. Welcome aboard!");
      router.push("/");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to save preferences. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-[#144736]">
            Welcome! Let’s Personalize Your Adventure
          </h1>
          <p className="text-[#144736]/80 mt-3">
            Share your preferences so we can recommend the best expeditions.
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#144736]/10">
            <h2 className="text-xl font-semibold text-[#144736] mb-6 text-center">
              Your Preferences
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-[#f8faf9] border border-[#144736]/10 rounded-2xl p-4">
                <label className="block text-sm font-semibold mb-3 text-center text-[#144736]">
                  Experience Level
                </label>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["beginner", "intermediate", "advanced"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperienceLevel(level)}
                      className={`px-4 py-2 rounded-full border text-sm font-semibold capitalize transition-all min-w-[110px] ${
                        experienceLevel === level
                          ? "bg-[#144736] text-white border-[#144736]"
                          : "border-[#144736]/30 text-[#144736] hover:bg-[#E7EDE9]"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#f8faf9] border border-[#144736]/10 rounded-2xl p-4">
                <label className="block text-sm font-semibold mb-3 text-center text-[#144736]">
                  Fitness Level
                </label>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["low", "moderate", "high"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFitnessLevel(level)}
                      className={`px-4 py-2 rounded-full border text-sm font-semibold capitalize transition-all min-w-[110px] ${
                        fitnessLevel === level
                          ? "bg-[#144736] text-white border-[#144736]"
                          : "border-[#144736]/30 text-[#144736] hover:bg-[#E7EDE9]"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#f8faf9] border border-[#144736]/10 rounded-2xl p-4">
                <label className="block text-sm font-semibold mb-3 text-center text-[#144736]">
                  Trip Duration
                </label>
                <div className="flex flex-wrap gap-2 justify-center">
                  {[5, 7, 10, 14, 18].map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() => setDaysAvailable(days)}
                      className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all min-w-[110px] ${
                        daysAvailable === days
                          ? "bg-[#144736] text-white border-[#144736]"
                          : "border-[#144736]/30 text-[#144736] hover:bg-[#E7EDE9]"
                      }`}
                    >
                      {days}+ Days
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#f8faf9] border border-[#144736]/10 rounded-2xl p-4">
                <label className="block text-sm font-semibold mb-3 text-center text-[#144736]">
                  Flexibility
                </label>
                <div className="flex flex-wrap gap-2 justify-center">
                  {[0, 2, 4, 7].map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setFlexibility(range)}
                      className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all min-w-[110px] ${
                        flexibility === range
                          ? "bg-[#144736] text-white border-[#144736]"
                          : "border-[#144736]/30 text-[#144736] hover:bg-[#E7EDE9]"
                      }`}
                    >
                      {range === 0 ? "Exact match" : `±${range} days`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#f8faf9] border border-[#144736]/10 rounded-2xl p-4">
                <label className="block text-sm font-semibold mb-3 text-center text-[#144736]">
                  Budget
                </label>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["low", "medium", "high"].map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setBudget(tier)}
                      className={`px-4 py-2 rounded-full border text-sm font-semibold capitalize transition-all min-w-[110px] ${
                        budget === tier
                          ? "bg-[#144736] text-white border-[#144736]"
                          : "border-[#144736]/30 text-[#144736] hover:bg-[#E7EDE9]"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#f8faf9] border border-[#144736]/10 rounded-2xl p-4 md:col-span-2 lg:col-span-3">
                <label className="block text-sm font-semibold mb-3 text-center text-[#144736]">
                  Location
                </label>
                <div className="flex flex-wrap gap-2 justify-center">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setLocation(loc)}
                      className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all min-w-[120px] ${
                        location === loc
                          ? "bg-[#144736] text-white border-[#144736]"
                          : "border-[#144736]/30 text-[#144736] hover:bg-[#E7EDE9]"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2">
              <button
                onClick={handleSave}
                disabled={saving || !isComplete}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  isComplete
                    ? "bg-[#144736] text-white hover:opacity-90"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                {saving ? "Saving..." : "Save & Continue"}
              </button>
              {!isComplete && (
                <p className="text-xs text-gray-500 text-center">
                  Select all options to see recommendations.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#144736]/10">
              <div className="flex flex-col items-center text-center gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-[#144736]">
                    Recommended Expeditions
                  </h2>
                  <p className="text-sm text-gray-600">
                    {isComplete
                      ? `Showing ${recommendedExpeditions.length} matching options`
                      : "Complete your selections to see matches"}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-[#144736]">
                  <ShieldCheck size={18} />
                  Curated for your profile
                </div>
              </div>
            </div>

            {loading && (
              <div className="w-full flex justify-center items-center mt-10">
                <Loader2 className="animate-spin" size={50} color="#144736" />
              </div>
            )}

            {!loading && isComplete && recommendedExpeditions.length === 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-8 text-center border border-[#144736]/10">
                <h3 className="text-xl font-semibold text-[#144736] mb-2">
                  No matches yet
                </h3>
                <p className="text-gray-600">
                  Try adjusting your preferences for more options.
                </p>
              </div>
            )}

            {!loading && !isComplete && (
              <div className="bg-white rounded-2xl shadow-sm p-8 text-center border border-[#144736]/10">
                <h3 className="text-xl font-semibold text-[#144736] mb-2">
                  Make your selections
                </h3>
                <p className="text-gray-600">
                  Choose all options on the left to unlock recommendations.
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {!loading &&
                isComplete &&
                recommendedExpeditions.map((expedition) => (
                  <Link
                    key={expedition._id}
                    href={`/expeditions/${expedition._id}`}
                    className="group"
                  >
                    <div className="relative overflow-hidden rounded-2xl shadow-sm bg-white border border-[#144736]/10">
                      <img
                        src={expedition.images?.[0]}
                        alt={expedition.title}
                        className="h-44 w-full object-cover"
                        loading="lazy"
                      />
                      <div className="p-4 space-y-3">
                        <div>
                          <h3 className="text-lg font-semibold text-[#144736]">
                            {expedition.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {expedition.location}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar size={16} className="text-[#144736]" />
                            {expedition.duration}
                          </span>
                          <span className="flex items-center gap-1 capitalize">
                            <TrendingUp size={16} className="text-[#144736]" />
                            {expedition.difficulty}
                          </span>
                          <span className="flex items-center gap-1 capitalize">
                            <MapPin size={16} className="text-[#144736]" />
                            {expedition.budget}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#144736] font-semibold">
                            ${expedition.price}
                          </span>
                          <span className="text-sm font-semibold text-[#144736] group-hover:underline">
                            View details
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
