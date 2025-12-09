"use client";

import { User, Mail, Calendar, MapPin, Edit3, Phone } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function ProfilePage() {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    joined: "January 2022",
    location: "Kathmandu, Nepal",
    profilePic: "https://cdn.pfps.gg/pfps/3783-developer.png",
  };

  const { data: session } = useSession();

  const useableUser = (session as any)?.user;

  return (
    <div className="min-h-screen bg-[#E7EDE9] pt-10 pb-20 px-4">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-40 h-40 rounded-full overflow-hidden shadow-lg">
              <img
                src={user.profilePic}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1
                className="text-4xl font-bold mb-4"
                style={{ color: "#144736" }}
              >
                {useableUser?.fullname}
              </h1>

              <div
                className="space-y-2 text-lg opacity-90"
                style={{ color: "#144736" }}
              >
                <p className="flex items-center gap-2 justify-center md:justify-start">
                  <Mail className="w-5 h-5" /> {useableUser?.email}
                </p>

                <p className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin className="w-5 h-5" /> {useableUser?.userLocation}
                </p>
                <p className="flex items-center gap-2 justify-center md:justify-start">
                  <Phone className="w-5 h-5" /> {useableUser?.phoneNum}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/profile/edit"
                  className=" px-8 py-3 bg-[#144736] text-white rounded-full font-semibold hover:opacity-90 transition"
                >
                  Edit Profile
                </Link>
              </div>
            </div>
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
