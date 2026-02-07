"use client";

import { Expedition } from "@/interfaces/expedition";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Page() {
  const { id } = useParams();
  const [expedition, setExpedition] = useState<Expedition | null>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const { data: session } = useSession();

  const user = (session as any)?.user;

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

  const [numOfPeople, setNumOfPeople] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [specialRequests, setSpecialRequests] = useState("");

  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactNumber, setEmergencyContactNumber] = useState("");

  const [dietaryRestrictions, setDietaryRestrictions] = useState("");
  const [medicalConditions, setMedicalConditions] = useState("");

  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !startDate ||
      !emergencyContactName ||
      !emergencyContactNumber ||
      !agreeToTerms
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (emergencyContactNumber.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }

    const payload = {
      expedition: expedition?._id,
      user: user?.id,
      numOfPeople,
      startDate,
      experienceLevel,
      specialRequests,
      emergencyContactName,
      emergencyContactNumber,
      dietaryRestrictions,
      medicalConditions,
      agreeToTerms,
    };

    try {
      setSubmitting(true);

      const response = await axios.post("/api/bookings/add", payload);

      await axios.post('/api/bookings/send-email', {
        customer_email: user?.email,
        customer_name: user?.fullname,
        expedition_name: expedition?.title,
        booking_id: response?.data?.bookingId,
        total_price: expedition?.price,
      });

      setShowSuccessModal(true);
      toast.success(response?.data?.message || "Booking submitted");

      setNumOfPeople(1);
      setStartDate("");
      setExperienceLevel("Beginner");
      setSpecialRequests("");
      setEmergencyContactName("");
      setEmergencyContactNumber("");
      setDietaryRestrictions("");
      setMedicalConditions("");
      setAgreeToTerms(false);

      router.push("/expeditions");
    } catch (err) {
      console.error(err);
      toast.error("Error submitting booking.");
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowSuccessModal(false)}
          />

          <div className="relative bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6">
            <h2 className="text-2xl font-bold text-[#144736] mb-2">
              Thank you for booking!
            </h2>
            <p className="text-gray-700 mb-4">
              We will contact you for more details shortly.
            </p>

            <div className="flex justify-end">
              <button
                onClick={() => setShowSuccessModal(false)}
                className="px-4 py-2 bg-[#144736] text-white rounded-md hover:brightness-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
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
                      value={numOfPeople}
                      onChange={(e) => setNumOfPeople(Number(e.target.value))}
                      className="w-full border border-gray-300 p-3 rounded-md"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      Preferred Start Date*
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={
                        new Date(Date.now() + 24 * 60 * 60 * 1000) // create variable
                          .toISOString()
                          .split("T")[0]
                      }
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
                    placeholder="Any special requirements or questions you have..."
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
                    placeholder="Shakyaa Shashwat"
                    className="w-full border border-gray-300 p-3 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Contact Phone *</label>
                  <input
                    value={emergencyContactNumber}
                    onChange={(e) => setEmergencyContactNumber(e.target.value)}
                    className="w-full border border-gray-300 p-3 rounded-md"
                    placeholder="9841231231"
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
                  placeholder="Vegetarian, gluten-free, nut allergy, etc."
                />
              </div>

              <div className="mt-4">
                <label className="text-sm">Medical Conditions</label>
                <textarea
                  value={medicalConditions}
                  onChange={(e) => setMedicalConditions(e.target.value)}
                  rows={2}
                  className="w-full border border-gray-300 p-3 rounded-md"
                  placeholder="Any medical conditions we should be aware of..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  This information is confidential and helps us ensure your
                  safety.
                </p>
              </div>
            </div>

            {/* Terms */}
            <div className="space-y-4">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => {
                    setAgreeToTerms(e.target.checked);
                  }}
                  className="mt-1"
                />
                <label className="ml-2 text-sm">
                  I agree to the terms and conditions *
                </label>
              </div>

              <button
                type="submit"
                disabled={
                  submitting ||
                  numOfPeople < 1 ||
                  !startDate ||
                  !agreeToTerms ||
                  !medicalConditions ||
                  !dietaryRestrictions ||
                  !emergencyContactName ||
                  !emergencyContactNumber ||
                  !specialRequests ||
                  !experienceLevel
                }
                className="w-full px-6 py-3 bg-[#144736] text-white rounded-md disabled:opacity-50"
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
