"use client";

import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [title, setTitle] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [difficulty, setDifficulty] = useState<string>("Beginner");
  const [budget, setBudget] = useState<string>("Low");
  const [capacity, setCapacity] = useState<string>("");

  const [shortDescription, setShortDescription] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [maxElevation, setMaxElevation] = useState<string>("");
  const [highlights, setHighlights] = useState<string>("");
  const [itinerary, setItinerary] = useState<string>("");
  const [included, setIncluded] = useState<string>("");
  const [notIncluded, setNotIncluded] = useState<string>("");

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-semibold">Add Expedition</h1>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-[#144736] text-white rounded font-medium"
            >
              Dashboard
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Expedition Details</h2>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Everest Base Camp"
                    className="w-full border p-3 rounded outline-none focus:ring-2 focus:ring-[#144736]/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Nepal"
                      className="w-full border p-3 rounded"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="10 Days"
                      className="w-full border p-3 rounded"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Price
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="price in USD"
                      className="w-full border p-3 rounded"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Difficulty
                    </label>
                    <select
                      className="w-full border p-3 rounded"
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value)}
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Budget
                    </label>
                    <select
                      className="w-full border p-3 rounded"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Group Size
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      placeholder="Max participants"
                      className="w-full border p-3 rounded"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Images (URLs)
                  </label>
                  <div className="space-y-2">
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        name="image1"
                        className="w-full border p-3 rounded"
                      />
                    </div>

                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        name="image2"
                        className="w-full border p-3 rounded"
                      />
                    </div>
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        name="image2"
                        className="w-full border p-3 rounded"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Short Description
                  </label>
                  <input
                    type="text"
                    name="shortDescription"
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                    placeholder="One-line summary"
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Full Description
                  </label>
                  <textarea
                    name="description"
                    rows={6}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write a detailed description of the expedition..."
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Max Elevation (meters)
                  </label>
                  <input
                    type="number"
                    name="maxElevation"
                    value={maxElevation}
                    onChange={(e) => setMaxElevation(e.target.value)}
                    placeholder="e.g., 5364"
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Highlights
                  </label>
                  <textarea
                    name="highlights"
                    rows={4}
                    value={highlights}
                    onChange={(e) => setHighlights(e.target.value)}
                    placeholder="Key highlights (one per line or comma-separated)..."
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Itinerary
                  </label>
                  <textarea
                    name="itinerary"
                    rows={6}
                    value={itinerary}
                    onChange={(e) => setItinerary(e.target.value)}
                    placeholder="Day-by-day itinerary..."
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    What's Included
                  </label>
                  <textarea
                    name="included"
                    rows={4}
                    value={included}
                    onChange={(e) => setIncluded(e.target.value)}
                    placeholder="What is included in the package (one per line or comma-separated)..."
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    What's Not Included
                  </label>
                  <textarea
                    name="notIncluded"
                    rows={4}
                    value={notIncluded}
                    onChange={(e) => setNotIncluded(e.target.value)}
                    placeholder="What is not included in the package (one per line or comma-separated)..."
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    className="px-5 py-2 bg-[#144736] text-white rounded font-medium"
                  >
                    Add Expedition
                  </button>

                  <Link
                    href="/dashboard"
                    className="px-5 py-2 border border-[#d1d5db] rounded font-medium text-[#144736]"
                  >
                    Cancel
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Preview column */}
          <div>
            <div className="bg-white rounded shadow-sm p-6 sticky top-6">
              <h3 className="text-lg font-semibold mb-4">Preview</h3>

              <div className="relative group rounded overflow-hidden">
                <img
                  src={
                    "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg"
                  }
                  alt={title || "expedition preview"}
                  className="w-full h-56 object-cover rounded"
                />

                <div className="p-4 bg-white">
                  <h4 className="font-semibold text-2xl">
                    {title || "Everest Base Camp"}
                  </h4>

                  {shortDescription ? (
                    <p className="mt-2 text-sm text-gray-700">
                      {shortDescription}
                    </p>
                  ) : null}

                  <p className="text-sm text-gray-600 mt-2">
                    {(location || "Nepal") + " • " + (difficulty || "Advanced")}
                  </p>

                  <p className="mt-3 text-sm text-gray-700">
                    Duration: {duration || "10 Days"}
                  </p>

                  {capacity ? (
                    <p className="mt-1 text-sm text-gray-700">
                      Capacity: {capacity}
                    </p>
                  ) : null}

                  <div className="mt-3 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#144736] text-white font-semibold capitalize">
                      {budget || "Low"}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-800 font-semibold">
                      {price ? `$${price}` : "$200"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
