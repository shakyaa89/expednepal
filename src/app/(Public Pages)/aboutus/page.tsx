"use client";

import { Mountain, Users, Globe, Award, Heart, Zap } from "lucide-react";
import Link from "next/link";

export default function AboutUs() {
  const values = [
    {
      icon: Mountain,
      title: "Adventure First",
      description:
        "We believe in pushing boundaries and exploring the world's most extraordinary destinations.",
    },
    {
      icon: Users,
      title: "Community Driven",
      description:
        "Building meaningful connections between adventurers from around the globe.",
    },
    {
      icon: Globe,
      title: "Sustainable Travel",
      description:
        "Committed to preserving the natural beauty of the places we explore for future generations.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Delivering world-class expeditions with expert guides and top-tier safety standards.",
    },
    {
      icon: Heart,
      title: "Local Impact",
      description:
        "Supporting local communities and contributing to sustainable development in Nepal.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "Continuously improving our services and experiences through technology and creativity.",
    },
  ];

  const stats = [
    { number: "500+", label: "Happy Adventurers" },
    { number: "15+", label: "Epic Expeditions" },
    { number: "10+", label: "Years Experience" },
    { number: "98%", label: "Customer Satisfaction" },
  ];

  const team = [
    {
      name: "Shashwat Shakya",
      role: "Developer",
      image: "https://cdn.pfps.gg/pfps/3783-developer.png",
      bio: "A passionate developer dedicated to crafting exceptional web experiences.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      {/* Hero Section */}
      <div className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop"
            alt="Mountain range"
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#144736]">
            About ExpedNepal
          </h1>
          <p className="text-lg md:text-xl text-[#144736] opacity-90">
            Crafting extraordinary mountain experiences since 2025
          </p>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div>
              <h2
                className="text-4xl font-bold mb-4"
                style={{ color: "#144736" }}
              >
                Our Mission
              </h2>
              <p
                className="text-lg leading-relaxed opacity-80"
                style={{ color: "#144736" }}
              >
                To provide unforgettable expedition experiences that connect
                adventurers with the majestic mountains of Nepal while fostering
                respect for nature and local communities. We believe every
                journey should transform you—not just the destination, but the
                person you become along the way.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2
                className="text-4xl font-bold mb-4"
                style={{ color: "#144736" }}
              >
                Our Vision
              </h2>
              <p
                className="text-lg leading-relaxed opacity-80"
                style={{ color: "#144736" }}
              >
                To be the world's most trusted and innovative expedition
                company, known for creating life-changing adventures that
                inspire environmental stewardship and cultural appreciation. We
                envision a world where exploration strengthens both personal
                spirit and global community.
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-2xl p-12 shadow-lg mb-20">
          <h2 className="text-4xl font-bold mb-6" style={{ color: "#144736" }}>
            Our Story
          </h2>
          <div
            className="space-y-4 text-lg leading-relaxed opacity-80"
            style={{ color: "#144736" }}
          >
            <p>
              ExpedNepal began with a simple dream: to share the magic of
              Nepal's mountains with the world. Founded by Raj Sharma, a
              passionate mountaineer with decades of experience navigating the
              Himalayas, our company emerged from a deep love for adventure and
              a commitment to sustainable tourism.
            </p>
            <p>
              What started as small group expeditions has grown into a
              comprehensive adventure platform serving hundreds of adventurers
              annually. Yet, our core values remain unchanged—authenticity,
              safety, and meaningful connection with both nature and people.
            </p>
            <p>
              Today, we're proud to be recognized leaders in responsible
              expeditionary tourism, employing local guides, supporting mountain
              communities, and pioneering sustainable adventure practices that
              preserve Nepal's pristine wilderness for generations to come.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: "#144736" }}
              >
                {stat.number}
              </div>
              <p className="text-lg opacity-70" style={{ color: "#144736" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            style={{ color: "#144736" }}
          >
            Our Core Values
          </h2>
          <p
            className="text-center text-lg opacity-70 mb-16"
            style={{ color: "#144736" }}
          >
            These principles guide every decision we make
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="p-8 rounded-xl border-2 border-[#144736] hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full mb-4 flex items-center justify-center bg-[#144736]">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ color: "#144736" }}
                  >
                    {value.title}
                  </h3>
                  <p className="opacity-70" style={{ color: "#144736" }}>
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          style={{ color: "#144736" }}
        >
          Meet The Team
        </h2>

        <div className="grid md:grid-cols-1 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="mb-6 overflow-hidden rounded-full w-48 h-48 mx-auto">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3
                className="text-2xl font-bold mb-2"
                style={{ color: "#144736" }}
              >
                {member.name}
              </h3>
              <p
                className="text-lg font-semibold mb-3"
                style={{ color: "#144736" }}
              >
                {member.role}
              </p>
              <p className="opacity-70" style={{ color: "#144736" }}>
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#144736] py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready for Your Adventure?
          </h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Join hundreds of adventurers who have experienced the magic of
            Nepal's mountains
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/expeditions"
              className="px-8 py-4 bg-white rounded-full text-[#144736] font-semibold text-lg hover:shadow-lg transition-shadow"
            >
              Explore Expeditions
            </Link>
            <Link
              href="/auth"
              className="px-8 py-4 border-2 border-white rounded-full text-white font-semibold text-lg hover:bg-white hover:text-[#144736] transition-all"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
          style={{ color: "#144736" }}
        >
          Get In Touch
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-xl border-2 border-[#144736]">
            <Mountain
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: "#144736" }}
            />
            <h3 className="text-xl font-bold mb-2" style={{ color: "#144736" }}>
              Kathmandu Office
            </h3>
            <p className="opacity-70" style={{ color: "#144736" }}>
              Tahachal, Kathmandu 44600
              <br />
              Nepal
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-xl border-2 border-[#144736]">
            <Heart
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: "#144736" }}
            />
            <h3 className="text-xl font-bold mb-2" style={{ color: "#144736" }}>
              Email Us
            </h3>
            <p className="opacity-70" style={{ color: "#144736" }}>
              info@expednepal.com
              <br />
              support@expednepal.com
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-xl border-2 border-[#144736]">
            <Globe
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: "#144736" }}
            />
            <h3 className="text-xl font-bold mb-2" style={{ color: "#144736" }}>
              Follow Us
            </h3>
            <p className="opacity-70" style={{ color: "#144736" }}>
              @ExpedNepal on Social Media
              <br />
              24/7 Support Available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
