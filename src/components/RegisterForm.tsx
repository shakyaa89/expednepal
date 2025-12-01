"use client";

import axios from "axios";
import { Eye, EyeOff, Globe, Lock, Mail, Phone, User } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (!fullname || !email || !password || !phoneNum || !location) {
        toast.error("All fields are required!");
        return;
      }

      if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        toast.error("Invalid email");
        return;
      }

      if (!phoneNum.match(/^[0-9]{10}$/)) {
        toast.error("Phone number must be exactly 10 numeric digits");
        return;
      }

      if (password !== confirmPassword) {
        toast.error("Passwords must be same!");
        return;
      }

      setLoading(true);

      const response = await axios.post("/api/auth/register", {
        fullname,
        email,
        password,
        phoneNum,
        userLocation: location,
      });

      toast.success(response?.data?.message);
      toast.success("Please login to continue");

      setFullname("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setPhoneNum("");
      setLocation("");

      return;
    } catch (error: any) {
      if (error?.response?.data?.message) {
        toast.error(error?.response?.data?.message);
      }
      console.log(error);
      return;
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold mb-2 text-[#144736]">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 text-[#144736]" />
            <input
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl text-[#144736] border-2 border-[#144736]/20 focus:outline-none transition-all"
              placeholder="Snowy Peak"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#144736]">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 left-4 text-[#144736]" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl text-[#144736] border-2 border-[#144736]/20 focus:outline-none transition-all"
              placeholder="your@email.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#144736]">
            Location
          </label>
          <div className="relative">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 text-[#144736]" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl text-[#144736] border-2 border-[#144736]/20 focus:outline-none transition-all"
              placeholder="Nepal, Kathmandu"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#144736]">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 text-[#144736]" />
            <input
              type="tel"
              value={phoneNum}
              onChange={(e) => setPhoneNum(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl text-[#144736] border-2 border-[#144736]/20 focus:outline-none transition-all"
              placeholder="9849999999"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#144736]">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 text-[#144736]" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-12 py-3 rounded-xl text-[#144736] border-2 border-[#144736]/20 focus:outline-none transition-all"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute transition-opacity -translate-y-1/2 opacity-50 right-4 top-1/2 hover:opacity-100"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-[#144736]" />
              ) : (
                <Eye className="w-5 h-5 text-[#144736]" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#144736]">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 text-[#144736]" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-12 pr-12 py-3 rounded-xl text-[#144736] border-2 border-[#144736]/20 focus:outline-none transition-all"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute transition-opacity -translate-y-1/2 opacity-50 right-4 top-1/2 hover:opacity-100"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5 text-[#144736]" />
              ) : (
                <Eye className="w-5 h-5 text-[#144736]" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          aria-disabled={loading}
          className="w-full py-4 rounded-xl text-white font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg bg-[#144736]"
        >
          {!loading ? "Create Account" : "Registering..."}
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;
