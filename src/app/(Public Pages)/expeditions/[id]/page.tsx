"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import {
  ChevronLeft,
  MapPin,
  Calendar,
  TrendingUp,
  DollarSign,
  Users,
  Mountain,
} from "lucide-react";
import Link from "next/link";
import ExpeditionDetailSkeleton from "@/components/ExpeditionDetailSkeleton";

interface Itinerary {
  day: number;
  title: string;
  description: string;
}

interface Expedition {
  _id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  budget: string;
  price: string;
  groupSize: string;
  elevation: string;
  images: string[];
  description: string;
  highlights: string[];
  itinerary: Itinerary[];
  included: string[];
  notIncluded: string[];
}

export default function ExpeditionDetailPage() {
  const { id } = useParams();
  const [expedition, setExpedition] = useState<Expedition | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (!id) return;

    const fetchExpedition = async () => {
      try {
        const res = await axios.get(`/api/expeditions/${id}`);
        setExpedition(res.data.data);
      } catch (err) {
        console.error("Error fetching expedition:", err);
      }
    };

    fetchExpedition();
  }, [id]);

  if (!expedition) return <ExpeditionDetailSkeleton />;

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      {/* Hero Section */}
      <div className="relative h-170 max-sm:h-[60vh] mb-6">
        <Link
          href="/expeditions"
          className="border-b border-[#144736]/40 py-2 px-5 absolute top-4 left-4 z-10 bg-[#144736]/90 backdrop-blur-sm rounded-full hover:opacity-70 transition-opacity"
        >
          <div className="flex items-center gap-1 text-white">
            <ChevronLeft size={20} />
            <span className="font-medium text-white">Back to Expeditions</span>
          </div>
        </Link>

        <img
          src={expedition.images[selectedImage]}
          alt={expedition.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-3xl">
            <h1 className="text-7xl max-sm:text-4xl font-bold mb-3">
              {expedition.title}
            </h1>
            <div className="flex flex-wrap justify-center gap-3 max-sm:gap-2">
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-[#144736] capitalize">
                {expedition.difficulty}
              </span>
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-white/20 backdrop-blur-sm">
                {expedition.duration}
              </span>
            </div>
            <h1 className="text-4xl max-sm:text-2xl font-bold mt-3">
              Starts from ${expedition.price}
            </h1>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="border-b border-[#144736]/40 px-6 pb-6 max-sm:px-4 max-sm:pb-4">
        <div className="max-w-6xl mx-auto flex gap-3 overflow-x-auto">
          {expedition.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`shrink-0 w-24 h-24 rounded overflow-hidden border-2 transition-all ${
                selectedImage === idx
                  ? "border-[#144736]"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Quick Info Cards */}
      <div className="border-b border-[#144736]/40 p-6 max-sm:p-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <DollarSign className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Price</span>
            <span className="font-semibold text-lg">${expedition.price}</span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <Calendar className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Duration</span>
            <span className="font-semibold text-lg">{expedition.duration}</span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <TrendingUp className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Difficulty</span>
            <span className="font-semibold text-lg capitalize">
              {expedition.difficulty}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <Mountain className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Max Elevation</span>
            <span className="font-semibold text-lg">
              {expedition.elevation}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <Users className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Group Size</span>
            <span className="font-semibold text-lg">
              {expedition.groupSize}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <MapPin className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Location</span>
            <span className="font-semibold text-lg">{expedition.location}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#144736]/40 max-w-6xl mx-auto">
        <div className="flex gap-8 px-6 max-sm:px-4 max-sm:gap-4 overflow-x-auto">
          {["overview", "itinerary", "included"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 font-medium capitalize whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "text-[#144736] border-b-2 border-[#144736]"
                  : "text-gray-600 hover:text-[#144736]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-6xl mx-auto p-6 max-sm:p-4 pb-20">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                About This Expedition
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {expedition.description}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Highlights</h2>
              <ul className="space-y-3">
                {expedition.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-[#144736] mt-2 shrink-0" />
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "itinerary" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-6">
              Day by Day Itinerary
            </h2>
            {expedition.itinerary.map((day, idx) => (
              <div key={idx} className="border-b border-[#144736]/40 p-5">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-[#144736] text-white flex items-center justify-center font-semibold">
                    {day.day}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{day.title}</h3>
                    <p className="text-gray-600">{day.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "included" && (
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">What's Included</h2>
              <ul className="space-y-3">
                {expedition.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-[#144736] mt-2 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Not Included</h2>
              <ul className="space-y-3">
                {expedition.notIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-[#144736] mt-2 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="bg-[#E7EDE9] p-4 pb-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 max-sm:flex-col">
          <div className="max-sm:text-center">
            <p className="text-sm text-gray-600">Starting from</p>
            <p className="text-3xl font-bold text-[#144736]">
              ${expedition.price} <br /> or Rs.{" "}
              {parseInt(expedition.price) * 144}
            </p>
          </div>
          <button className="px-8 py-3 bg-[#144736] text-white font-semibold rounded hover:bg-[#144736]/90 transition-colors max-sm:w-full">
            Book This Expedition
          </button>
        </div>
      </div>
    </div>
  );
}
