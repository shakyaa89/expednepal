"use client";

import { User, Mail, Calendar, MapPin, Edit3 } from "lucide-react";

export default function ProfilePage() {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    joined: "January 2022",
    location: "Kathmandu, Nepal",
    avatar:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=800&q=80",
  };

  const pastExpeditions = [
    {
      title: "Langtang Valley Adventure",
      date: "May 2023",
      image:
        "https://nepalhikingadventure.com/wp-content/uploads/2019/07/Langtang_Lerung.jpg",
    },
    {
      title: "Everest Base Camp",
      date: "Oct 2022",
      image:
        "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-[#E7EDE9] pt-10 pb-20 px-4">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-40 h-40 rounded-full overflow-hidden shadow-lg">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1
                className="text-4xl font-bold mb-4"
                style={{ color: "#144736" }}
              >
                {user.name}
              </h1>

              <div
                className="space-y-2 text-lg opacity-90"
                style={{ color: "#144736" }}
              >
                <p className="flex items-center gap-2 justify-center md:justify-start">
                  <Mail className="w-5 h-5" /> {user.email}
                </p>
                <p className="flex items-center gap-2 justify-center md:justify-start">
                  <Calendar className="w-5 h-5" /> Joined: {user.joined}
                </p>
                <p className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin className="w-5 h-5" /> {user.location}
                </p>
              </div>

              <button className="mt-6 px-8 py-3 bg-[#144736] text-white rounded-full font-semibold hover:opacity-90 transition">
                <span className="flex items-center justify-center gap-2">
                  <Edit3 className="w-5 h-5" />
                  Edit Profile
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Past Expeditions */}
        <div>
          <h2
            className="text-4xl font-bold mb-8 text-center"
            style={{ color: "#144736" }}
          >
            Past Expeditions
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {pastExpeditions.map((trip, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 bg-white">
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: "#144736" }}
                  >
                    {trip.title}
                  </h3>
                  <p
                    className="opacity-70 text-lg"
                    style={{ color: "#144736" }}
                  >
                    {trip.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-3xl p-12 text-center bg-[#144736] shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Ready for Your Next Journey?
          </h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Explore new destinations crafted just for adventurous spirits
          </p>
          <button className="px-10 py-4 rounded-full text-white text-lg font-semibold border-2 border-white hover:bg-[#E7EDE9] hover:text-[#144736] transition-all">
            Browse Expeditions
          </button>
        </div>
      </div>
    </div>
  );
}
