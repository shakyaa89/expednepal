import React from "react";

const ExpeditionDetailSkeleton = () => {
  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      {/* Hero Section Skeleton */}
      <div className="relative h-170 max-sm:h-[60vh] mb-6 bg-gray-200 animate-pulse">
        {/* Back button skeleton */}
        <div className="absolute top-4 left-4 z-10">
          <div className="w-32 h-10 bg-black/20 rounded-full"></div>
        </div>

        {/* Hero content skeleton */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-3xl space-y-4">
            <div className="h-16 bg-white/30 rounded max-sm:h-10 w-full"></div>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="h-8 w-20 bg-white/30 rounded-full"></div>
              <div className="h-8 w-24 bg-white/30 rounded-full"></div>
            </div>
            <div className="h-10 bg-white/30 rounded max-sm:h-8 w-64 mx-auto"></div>
          </div>
        </div>
      </div>

      {/* Gallery Skeleton */}
      <div className="border-b border-[#144736]/40 px-6 pb-6 max-sm:px-4 max-sm:pb-4">
        <div className="max-w-6xl mx-auto flex gap-3 overflow-x-auto">
          {[1, 2, 3, 4].map((_, idx) => (
            <div
              key={idx}
              className="shrink-0 w-24 h-24 bg-gray-200 rounded animate-pulse"
            ></div>
          ))}
        </div>
      </div>

      {/* Quick Info Cards Skeleton */}
      <div className="border-b border-[#144736]/40 p-6 max-sm:p-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((_, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center p-4 border border-[#144736]/40 rounded animate-pulse"
            >
              <div className="w-6 h-6 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-16 bg-gray-200 rounded mb-1"></div>
              <div className="h-5 w-20 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs Skeleton */}
      <div className="border-b border-[#144736]/40 max-w-6xl mx-auto">
        <div className="flex gap-8 px-6 max-sm:px-4 max-sm:gap-4 overflow-x-auto">
          {["overview", "itinerary", "included"].map((tab, idx) => (
            <div
              key={tab}
              className={`py-4 font-medium capitalize whitespace-nowrap transition-colors animate-pulse ${
                idx === 0
                  ? "bg-gray-200 rounded h-6 w-20"
                  : "h-6 w-20 bg-gray-100 rounded"
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Tab Content Skeleton */}
      <div className="max-w-6xl mx-auto p-6 max-sm:p-4 pb-20 animate-pulse">
        {/* Overview Tab Skeleton */}
        <div className="space-y-8">
          <div>
            <div className="h-8 bg-gray-200 rounded mb-4 w-64"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          </div>

          <div>
            <div className="h-8 bg-gray-200 rounded mb-4 w-40"></div>
            <div className="space-y-3">
              {[1, 2, 3, 4].map((_, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-1 h-1 bg-gray-200 rounded-full mt-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Skeleton */}
      <div className="bg-[#E7EDE9] p-4 pb-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 max-sm:flex-col">
          <div className="max-sm:text-center animate-pulse">
            <div className="h-4 w-20 bg-gray-200 rounded mb-1"></div>
            <div className="h-8 w-32 bg-gray-200 rounded"></div>
          </div>
          <div className="h-12 w-48 bg-gray-200 rounded animate-pulse max-sm:w-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ExpeditionDetailSkeleton;
