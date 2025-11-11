"use client";

import { Compass, Calendar, Users, ArrowRight } from "lucide-react";

export default function Home() {
  const expeditions = [
    {
      title: "Himalayan Trek",
      location: "Nepal",
      duration: "14 Days",
      difficulty: "Advanced",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    },
    {
      title: "Amazon Rainforest",
      location: "Brazil",
      duration: "10 Days",
      difficulty: "Moderate",
      image:
        "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=600&fit=crop",
    },
    {
      title: "Arctic Explorer",
      location: "Norway",
      duration: "7 Days",
      difficulty: "Challenging",
      image:
        "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&h=600&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1920&h=1080&fit=crop"
            alt="Mountain landscape"
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#144736]">
            Explore the World's <br />
            Greatest Adventures
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-80 text-[#144736]">
            Embark on unforgettable journeys to the most breathtaking
            destinations on Earth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-[#144736] rounded-full text-white font-semibold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              View Expeditions <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-full font-semibold text-lg border-2 border-[#144736] text-[#144736] hover:bg-[#144736] hover:text-white hover:border-[#144736] transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-[#144736]">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <h3
              className="text-2xl font-bold mb-3"
              style={{ color: "#144736" }}
            >
              Expert Guides
            </h3>
            <p className="opacity-70" style={{ color: "#144736" }}>
              Led by experienced professionals who know every trail and terrain
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-[#144736]">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h3
              className="text-2xl font-bold mb-3"
              style={{ color: "#144736" }}
            >
              Flexible Dates
            </h3>
            <p className="opacity-70" style={{ color: "#144736" }}>
              Multiple departure dates throughout the year to fit your schedule
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
            <div
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: "#144736" }}
            >
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3
              className="text-2xl font-bold mb-3"
              style={{ color: "#144736" }}
            >
              Small Groups
            </h3>
            <p className="opacity-70" style={{ color: "#144736" }}>
              Intimate group sizes for a personalized adventure experience
            </p>
          </div>
        </div>
      </div>

      {/* Featured Expeditions */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "#144736" }}
          >
            Featured Expeditions
          </h2>
          <p className="text-xl opacity-70" style={{ color: "#144736" }}>
            Discover our most popular adventures
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {expeditions.map((expedition, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={expedition.image}
                  alt={expedition.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3
                    className="text-2xl font-bold"
                    style={{ color: "#144736" }}
                  >
                    {expedition.title}
                  </h3>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: "#144736" }}
                  >
                    {expedition.difficulty}
                  </span>
                </div>
                <p
                  className="text-sm mb-4 opacity-70"
                  style={{ color: "#144736" }}
                >
                  {expedition.location} • {expedition.duration}
                </p>
                {/* <button className="w-full py-3 rounded-full font-semibold text-white hover:opacity-90 transition-opacity bg-[#144736]">
                  Learn More
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="rounded-3xl p-12 md:p-20 text-center bg-[#144736] shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Join thousands of adventurers who have discovered the world with us
          </p>
          <button className="px-10 py-4 rounded-full text-lg font-semibold border-2 border-white hover:bg-[#E7EDE9] hover:text-[#144736] transition-all">
            Start Planning
          </button>
        </div>
      </div>
    </div>
  );
}
