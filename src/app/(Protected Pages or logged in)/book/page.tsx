"use client";

import { useForm } from "react-hook-form";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

interface BookingFormValues {
  expeditionId?: string;
  expeditionTitle?: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  numberOfPeople: number;
  preferredDate: string;
  specialRequests: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  dietaryRestrictions: string;
  medicalConditions: string;
  experienceLevel: string;
  agreeToTerms: boolean;
}

export default function BookExpeditionPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    defaultValues: {
      numberOfPeople: 1,
      experienceLevel: "Beginner",
    },
  });

  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data: BookingFormValues) => {
    try {
      setSubmitting(true);

      await axios.post("/api/bookexpedition", data);

      toast.success(
        "Booking request submitted successfully! We'll contact you soon."
      );
      reset();
    } catch (err) {
      console.error(err);
      toast.error("Error submitting booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <h1 className="text-3xl font-bold text-[#144736] mb-2">
            Book Your Expedition
          </h1>
          <p className="text-gray-600 mb-6">
            Fill out the form below to reserve your spot on this amazing
            adventure.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Booking Details */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Booking Details
              </h2>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Number of People <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      {...register("numberOfPeople", {
                        required: "Number of people is required",
                        min: {
                          value: 1,
                          message: "At least 1 person required",
                        },
                      })}
                      className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                    />
                    {errors.numberOfPeople && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.numberOfPeople.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Start Date{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      {...register("preferredDate", {
                        required: "Preferred date is required",
                      })}
                      className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                    />
                    {errors.preferredDate && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.preferredDate.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Experience Level <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register("experienceLevel")}
                    className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special Requests or Questions
                  </label>
                  <textarea
                    {...register("specialRequests")}
                    rows={4}
                    className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                    placeholder="Any special requirements or questions you have..."
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Emergency Contact
              </h2>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register("emergencyContactName", {
                        required: "Emergency contact name is required",
                      })}
                      className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                      placeholder="Jane Doe"
                    />
                    {errors.emergencyContactName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.emergencyContactName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      {...register("emergencyContactPhone", {
                        required: "Emergency contact phone is required",
                      })}
                      className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                      placeholder="+1 234 567 8900"
                    />
                    {errors.emergencyContactPhone && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.emergencyContactPhone.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Health Information */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Health Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dietary Restrictions or Allergies
                  </label>
                  <textarea
                    {...register("dietaryRestrictions")}
                    rows={2}
                    className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                    placeholder="Vegetarian, gluten-free, nut allergy, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Medical Conditions
                  </label>
                  <textarea
                    {...register("medicalConditions")}
                    rows={2}
                    className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#144736] focus:border-transparent"
                    placeholder="Any medical conditions we should be aware of..."
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    This information is confidential and helps us ensure your
                    safety.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-4">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  {...register("agreeToTerms", {
                    required: "You must agree to the terms and conditions",
                  })}
                  className="mt-1 h-4 w-4 text-[#144736] border-gray-300 rounded focus:ring-[#144736]"
                />
                <label className="ml-2 text-sm text-gray-700">
                  I agree to the{" "}
                  <a href="#" className="text-[#144736] underline">
                    terms and conditions
                  </a>{" "}
                  and understand the risks involved in this expedition.{" "}
                  <span className="text-red-500">*</span>
                </label>
              </div>
              {errors.agreeToTerms && (
                <p className="text-red-500 text-sm">
                  {errors.agreeToTerms.message}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 bg-[#144736] text-white rounded-md font-medium hover:bg-[#1a5a44] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Submitting..." : "Submit Booking Request"}
              </button>

              <p className="text-sm text-gray-600 text-center">
                After submitting, our team will contact you within 24-48 hours
                to confirm availability and finalize your booking.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
