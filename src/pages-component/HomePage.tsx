"use client";

import { Expedition } from "@/interfaces/expedition";
import axios from "axios";
import { Compass, Calendar, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [expeditions, setExpeditions] = useState<Expedition[]>([]);

  async function fetchExpedition() {
    try {
      const response = await axios.get("/api/expeditions");

      console.log(response?.data?.data);
      const recent = response?.data?.data.slice(-3);
      setExpeditions(recent);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchExpedition();
  }, []);

  // const expeditions = [
  //   {
  //     id: 1,
  //     title: "Annapurna Circuit",
  //     location: "Nepal",
  //     duration: "10 Days",
  //     difficulty: "Intermediate",
  //     image:
  //       "https://www.intrepidtravel.com/adventures/wp-content/uploads/2018/05/Hiker-800.jpg",
  //   },
  //   {
  //     id: 2,
  //     title: "Langtang Valley Adventure",
  //     location: "Nepal",
  //     duration: "10 Days",
  //     difficulty: "Moderate",
  //     image:
  //       "https://nepalhikingadventure.com/wp-content/uploads/2019/07/Langtang_Lerung.jpg",
  //   },
  //   {
  //     id: 3,
  //     title: "Everest Base Camp",
  //     location: "Nepal",
  //     duration: "10 Days",
  //     difficulty: "Advanced",
  //     image:
  //       "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg",
  //   },
  // ];

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://hsj.com.np/uploads/0000/386/2020/05/05/bhairav-kunda.jpeg"
            alt="Mountain landscape"
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#144736]">
            Explore the World's <br />
            Greatest Adventures
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-[#144736]">
            Embark on unforgettable journeys to the most breathtaking
            destinations on Earth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/expeditions"
              className="px-8 py-4 bg-[#144736] rounded-full text-white font-semibold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              View Expeditions <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="px-8 py-4 rounded-full font-semibold text-lg border-2 border-[#144736] text-[#144736] hover:bg-[#144736] hover:text-white hover:border-[#144736] transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-2xl">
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

          <div className="text-center p-8 rounded-2xl">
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

          <div className="text-center p-8 rounded-2xl">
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
              className=" rounded-2xl h-40 hover:h-100 z-10 overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300"
            >
              <div className="group relative h-full overflow-hidden ">
                <img
                  src={expedition.images[0]}
                  alt={expedition.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 p-6 h-full flex flex-col items-start justify-end bg-black/20 group-hover:bg-black/70 transition-all duration-300">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {expedition.title}
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-white mb-3 bg-[#144736]">
                    {expedition.difficulty}
                  </span>
                  <p className="text-sm opacity-70 text-white">
                    {expedition.location} • {expedition.duration}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="rounded-3xl p-12 md:p-20 text-center bg-[#144736] shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Join thousands of adventurers who have discovered the world with us
          </p>
          <button className="px-10 py-4 rounded-full text-white text-lg font-semibold border-2 border-white hover:bg-[#E7EDE9] hover:text-[#144736] transition-all">
            Start Planning
          </button>
        </div>
      </div>
    </div>
  );
}
