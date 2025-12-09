"use client";

import { Expedition } from "@/interfaces/expedition";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { set } from "mongoose";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Page() {
  const { id } = useParams();
  const [expedition, setExpedition] = useState<Expedition | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch Expedition
  useEffect(() => {
    const fetchExpedition = async () => {
      if (!id) return;
      try {
        const res = await axios.get(`/api/expeditions/${id}`);
        setExpedition(res.data.data);
      } catch (err) {
        console.error("Error fetching expedition:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchExpedition();
  }, [id]);

  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [preferredDate, setPreferredDate] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [specialRequests, setSpecialRequests] = useState("");

  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState("");

  const [dietaryRestrictions, setDietaryRestrictions] = useState("");
  const [medicalConditions, setMedicalConditions] = useState("");

  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !preferredDate ||
      !emergencyContactName ||
      !emergencyContactPhone ||
      !agreeToTerms
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    const payload = {
      expeditionId: id,
      expeditionTitle: expedition?.title,
      numberOfPeople,
      preferredDate,
      experienceLevel,
      specialRequests,
      emergencyContactName,
      emergencyContactPhone,
      dietaryRestrictions,
      medicalConditions,
      agreeToTerms,
    };

    try {
      setSubmitting(true);
      await axios.post("/api/bookexpedition", payload);
      toast.success("Booking request submitted successfully!");

      // Reset fields
      setNumberOfPeople(1);
      setPreferredDate("");
      setExperienceLevel("Beginner");
      setSpecialRequests("");
      setEmergencyContactName("");
      setEmergencyContactPhone("");
      setDietaryRestrictions("");
      setMedicalConditions("");
      setAgreeToTerms(false);
    } catch (err) {
      console.error(err);
      toast.error("Error submitting booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Expedition Details */}
        {expedition && (
          <div className="mb-6 bg-white shadow p-6 rounded-lg md:flex">
            <div>
              <h1 className="text-3xl font-bold text-[#144736] mb-2">
                {expedition.title}
              </h1>
              <p className="text-gray-700">{expedition.description}</p>

              <div className="mt-4 text-sm text-gray-600">
                <p>
                  <span className="font-semibold">Duration:</span>{" "}
                  {expedition.duration}
                </p>
                <p>
                  <span className="font-semibold">Price:</span> $
                  {expedition.price}
                </p>
              </div>
            </div>
            <img
              src={expedition.images[0]}
              alt="expedition image"
              className="h-50 w-auto rounded mt-4 md:mt-0 md:ml-4"
            />
          </div>
        )}

        {loading && (
          <div className="mb-6 bg-white  shadow p-6 rounded-lg flex justify-center">
            <Loader2 className="animate-spin mr-2" size={40} />
          </div>
        )}

        {/* Booking Form */}
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <h1 className="text-3xl font-bold text-[#144736] mb-2">
            Book Your Expedition
          </h1>
          <p className="text-gray-600 mb-6">
            Fill out the form below to reserve your spot on this adventure.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Booking Details */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Booking Details
              </h2>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">
                      Number of People *
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={numberOfPeople}
                      onChange={(e) =>
                        setNumberOfPeople(Number(e.target.value))
                      }
                      className="w-full border border-gray-300 p-3 rounded-md"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      Preferred Start Date *
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full border border-gray-300 p-3 rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-1">Experience Level</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full border border-gray-300 p-3 rounded-md"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-1">Special Requests</label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full border border-gray-300 p-3 rounded-md"
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Emergency Contact
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1">Contact Name *</label>
                  <input
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    className="w-full border border-gray-300 p-3 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Contact Phone *</label>
                  <input
                    value={emergencyContactPhone}
                    onChange={(e) => setEmergencyContactPhone(e.target.value)}
                    className="w-full border border-gray-300 p-3 rounded-md"
                  />
                </div>
              </div>
            </div>

            {/* Health Info */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Health Information
              </h2>

              <div>
                <label className="text-sm">Dietary Restrictions</label>
                <textarea
                  value={dietaryRestrictions}
                  onChange={(e) => setDietaryRestrictions(e.target.value)}
                  rows={2}
                  className="w-full border border-gray-300 p-3 rounded-md"
                />
              </div>

              <div className="mt-4">
                <label className="text-sm">Medical Conditions</label>
                <textarea
                  value={medicalConditions}
                  onChange={(e) => setMedicalConditions(e.target.value)}
                  rows={2}
                  className="w-full border border-gray-300 p-3 rounded-md"
                />
              </div>
            </div>

            {/* Terms */}
            <div className="space-y-4">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="mt-1"
                />
                <label className="ml-2 text-sm">
                  I agree to the terms and conditions *
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 bg-[#144736] text-white rounded-md"
              >
                {submitting ? "Submitting..." : "Submit Booking Request"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Page;
