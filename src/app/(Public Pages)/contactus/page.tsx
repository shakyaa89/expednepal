"use client";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export default function ContactUs() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Location",
      details: ["Tahachal, Kathmandu", "44600, Nepal"],
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+977 984999999"],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: ["info@expednepal.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sun: 10:00 AM - 4:00 PM"],
    },
  ];

  const faqs = [
    {
      question: "How do I book an expedition?",
      answer:
        "You can browse available expeditions on our Expeditions page, select your preferred dates, and complete the booking through our secure online system. Alternatively, contact our team for personalized assistance.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "Cancellations made 30 days before the expedition start date receive a full refund. Cancellations within 30 days are subject to a 50% fee. Less than 7 days receive no refund.",
    },
    {
      question: "Do you provide travel insurance?",
      answer:
        "We recommend purchasing travel insurance independently. Our team can provide guidance on reputable providers that cover mountaineering activities.",
    },
    {
      question: "What is the fitness requirement?",
      answer:
        "Fitness requirements vary by expedition. Most require moderate fitness. We provide detailed preparation guidelines for each expedition level.",
    },
    {
      question: "Are meals included in the package?",
      answer:
        "Yes, all meals are included during the expedition. We cater to dietary requirements with advance notice.",
    },
    {
      question: "What should I pack?",
      answer:
        "We provide a detailed packing list for each expedition. Essential items include proper hiking boots, weather-appropriate clothing, and personal medications.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#E7EDE9]">
      {/* Hero Section */}
      <div className="relative h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop"
            alt="Contact background"
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#144736]">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-[#144736] opacity-90">
            Have questions? We're here to help you plan your adventure
          </p>
        </div>
      </div>

      {/* Contact Information Cards */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-[#144736]"
              >
                <Icon className="w-10 h-10 mb-4" style={{ color: "#144736" }} />
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#144736" }}
                >
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p
                      key={idx}
                      className="opacity-70"
                      style={{ color: "#144736" }}
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            style={{ color: "#144736" }}
          >
            Send Us a Message
          </h2>
          <p
            className="text-center text-lg opacity-70 mb-12"
            style={{ color: "#144736" }}
          >
            Fill out the form below and we'll respond within 24 hours
          </p>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "#144736" }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#144736] focus:outline-none focus:border-[#144736] bg-white"
                  style={{ color: "#144736" }}
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "#144736" }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#144736] focus:outline-none focus:border-[#144736] bg-white"
                  style={{ color: "#144736" }}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "#144736" }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+977 XXXXXXXXXX"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#144736] focus:outline-none focus:border-[#144736] bg-white"
                  style={{ color: "#144736" }}
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "#144736" }}
                >
                  Subject
                </label>
                <select
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#144736] focus:outline-none focus:border-[#144736] bg-white"
                  style={{ color: "#144736" }}
                >
                  <option value="">Select a subject</option>
                  <option value="booking">Expedition Booking</option>
                  <option value="inquiry">General Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label
                className="block text-sm font-semibold mb-2"
                style={{ color: "#144736" }}
              >
                Message
              </label>
              <textarea
                placeholder="Tell us more about your inquiry..."
                rows={6}
                className="w-full px-4 py-3 rounded-lg border-2 border-[#144736] focus:outline-none focus:border-[#144736] bg-white resize-none"
                style={{ color: "#144736" }}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#144736] text-white py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
          style={{ color: "#144736" }}
        >
          Find Us
        </h2>
        <div className="rounded-2xl overflow-hidden shadow-lg h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7064.835312401701!2d85.2922127!3d27.70438815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb185eee4f7537%3A0x43564f5d2156a30d!2sTahachal%20Physical%20Fitness%20Center%20and%20Swimming%20Pool%20and%20Futsal%20Arena!5e0!3m2!1sen!2snp!4v1764171095628!5m2!1sen!2snp"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            style={{ color: "#144736" }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-center text-lg opacity-70 mb-12"
            style={{ color: "#144736" }}
          >
            Find answers to common questions about our expeditions
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border-2 border-[#144736] overflow-hidden"
              >
                <div className="px-6 py-4 bg-[#144736] text-white font-semibold text-left">
                  {faq.question}
                </div>
                <div className="px-6 py-4 bg-[#E7EDE9]">
                  <p className="opacity-80" style={{ color: "#144736" }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Links Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
          style={{ color: "#144736" }}
        >
          Connect With Us
        </h2>
        <div className="flex justify-center gap-8">
          <a
            href="https://facebook.com/expednepal"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 rounded-full bg-[#144736] flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <Facebook className="w-8 h-8 text-white" />
          </a>
          <a
            href="https://instagram.com/expednepal"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 rounded-full bg-[#144736] flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <Instagram className="w-8 h-8 text-white" />
          </a>
          <a
            href="https://twitter.com/expednepal"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 rounded-full bg-[#144736] flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <Twitter className="w-8 h-8 text-white" />
          </a>
        </div>
      </div>
    </div>
  );
}
