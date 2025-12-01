"use client";

import { useState } from "react";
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

const expeditionDetail = {
  id: 1,
  title: "Everest Base Camp",
  location: "Nepal",
  duration: "10 Days",
  difficulty: "Advanced",
  budget: "high",
  price: "$1,299",
  groupSize: "8-12 people",
  elevation: "5,364m (17,598ft)",
  image:
    "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg",
  gallery: [
    "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg",
    "https://worldalpinetreks.com/uploads/2024/06/mount-everest-base-camp-trek.jpg",
    "https://nepalhikingadventure.com/wp-content/uploads/2019/07/Langtang_Lerung.jpg",
    "https://images.squarespace-cdn.com/content/v1/583243e64402433d874f1b16/2c6fc5f4-0b62-4a27-9967-517ca22c7132/shutterstock_1235207290.jpg",
  ],
  description:
    "Embark on the adventure of a lifetime with our Everest Base Camp trek. This iconic journey takes you through the heart of the Himalayas, offering breathtaking views of the world's highest peaks, authentic Sherpa culture, and an unforgettable experience at the base of Mount Everest.",
  highlights: [
    "Stand at Everest Base Camp at 5,364m",
    "Panoramic views from Kala Patthar",
    "Visit ancient Buddhist monasteries",
    "Experience Sherpa culture in Namche Bazaar",
    "Trek through Sagarmatha National Park",
    "Witness stunning sunrise over Everest",
  ],
  itinerary: [
    {
      day: 1,
      title: "Arrival in Kathmandu",
      description: "Transfer to hotel and trek briefing",
    },
    {
      day: 2,
      title: "Fly to Lukla & Trek to Phakding",
      description: "Scenic mountain flight and easy trek",
    },
    {
      day: 3,
      title: "Phakding to Namche Bazaar",
      description: "Cross suspension bridges and climb to Sherpa capital",
    },
    {
      day: 4,
      title: "Acclimatization Day",
      description: "Rest day with optional hikes to Everest View Hotel",
    },
    {
      day: 5,
      title: "Namche to Tengboche",
      description: "Trek through rhododendron forests to famous monastery",
    },
    {
      day: 6,
      title: "Tengboche to Dingboche",
      description: "Continue into higher altitude zones",
    },
    {
      day: 7,
      title: "Acclimatization in Dingboche",
      description: "Short hike to Nangkartshang Peak",
    },
    {
      day: 8,
      title: "Dingboche to Lobuche",
      description: "Trek past memorials to fallen climbers",
    },
    {
      day: 9,
      title: "Lobuche to Gorak Shep & EBC",
      description: "Reach Everest Base Camp and return to Gorak Shep",
    },
    {
      day: 10,
      title: "Return to Lukla",
      description: "Descend through familiar paths and fly back to Kathmandu",
    },
  ],
  included: [
    "All accommodation during trek",
    "All meals during trek (breakfast, lunch, dinner)",
    "Professional English-speaking guide",
    "Porter service (2:1 ratio)",
    "Kathmandu-Lukla-Kathmandu flights",
    "All necessary permits and park fees",
    "First aid kit and oxygen cylinder",
  ],
  notIncluded: [
    "International flights",
    "Nepal visa fees",
    "Travel insurance",
    "Personal expenses and tips",
    "Additional meals in Kathmandu",
    "Hot showers and battery charging",
  ],
};

export default function ExpeditionDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      {/* Hero Section */}
      <div className="relative h-170 max-sm:h-[60vh] mb-6">
        <Link
          href="/expeditions"
          className=" border-b border-[#144736]/40 py-2 px-5 absolute top-4 left-4 z-10 bg-[#144736]/90 backdrop-blur-sm rounded-full hover:opacity-70 transition-opacity"
        >
          <div className="flex items-center gap-1 text-white">
            <ChevronLeft size={20} />
            <span className="font-medium text-white">Back to Expeditions</span>
          </div>
        </Link>
        <img
          src={expeditionDetail.gallery[selectedImage]}
          alt={expeditionDetail.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-3xl">
            <h1 className="text-7xl max-sm:text-4xl font-bold mb-3">
              {expeditionDetail.title}
            </h1>
            <div className="flex flex-wrap justify-center gap-3 max-sm:gap-2">
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-[#144736] capitalize">
                {expeditionDetail.difficulty}
              </span>
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-white/20 backdrop-blur-sm">
                {expeditionDetail.duration}
              </span>
            </div>
            <h1 className="text-4xl max-sm:text-2xl font-bold mt-3">
              Starts from {expeditionDetail.price}
            </h1>
          </div>
        </div>
      </div>

      {/* Gallery Thumbnails */}
      <div className="border-b border-[#144736]/40 px-6 pb-6 max-sm:px-4 max-sm:pb-4">
        <div className="max-w-6xl mx-auto flex gap-3 overflow-x-auto">
          {expeditionDetail.gallery.map((img, idx) => (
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
            <span className="font-semibold text-lg">
              {expeditionDetail.price}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <Calendar className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Duration</span>
            <span className="font-semibold text-lg">
              {expeditionDetail.duration}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <TrendingUp className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Difficulty</span>
            <span className="font-semibold text-lg capitalize">
              {expeditionDetail.difficulty}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <Mountain className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Max Elevation</span>
            <span className="font-semibold text-lg">
              {expeditionDetail.elevation}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <Users className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Group Size</span>
            <span className="font-semibold text-lg">
              {expeditionDetail.groupSize}
            </span>
          </div>
          <div className="flex flex-col items-center p-4 border border-[#144736]/40 rounded">
            <MapPin className="text-[#144736] mb-2" size={24} />
            <span className="text-sm text-gray-600">Location</span>
            <span className="font-semibold text-lg">
              {expeditionDetail.location}
            </span>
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

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6 max-sm:p-4 pb-20">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                About This Expedition
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {expeditionDetail.description}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Highlights</h2>
              <ul className="space-y-3">
                {expeditionDetail.highlights.map((highlight, idx) => (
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
            {expeditionDetail.itinerary.map((day, idx) => (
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
                {expeditionDetail.included.map((item, idx) => (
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
                {expeditionDetail.notIncluded.map((item, idx) => (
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

      {/* Fixed Bottom CTA */}
      <div className="bg-[#E7EDE9] p-4 pb-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 max-sm:flex-col">
          <div className="max-sm:text-center">
            <p className="text-sm text-gray-600">Starting from</p>
            <p className="text-3xl font-bold text-[#144736]">
              {expeditionDetail.price}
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
