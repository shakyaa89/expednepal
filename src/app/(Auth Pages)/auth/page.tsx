"use client";

import LoginForm from "@/components/LoginForm";
import RegisterForm from "@/components/RegisterForm";
import { Mountain, Mail, Lock, User, Phone, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function AuthPages() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#E7EDE9]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Mountain className="w-10 h-10 text-[#144736]" />
            <span className="text-3xl font-bold text-[#144736]">
              ExpedNepal
            </span>
          </div>
          <p className="opacity-70 text-[#144736]">
            {isLogin
              ? "Welcome back, adventurer!"
              : "Start your journey with us"}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <div className="flex rounded-full p-1 mb-8 bg-[#E7EDE9]">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-full font-semibold transition-all ${
                isLogin
                  ? "text-white shadow-lg bg-[#144736]"
                  : "text-[#144736] text-opacity-60"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-full font-semibold transition-all ${
                !isLogin
                  ? "text-white shadow-lg bg-[#144736]"
                  : "text-[#144736] text-opacity-60"
              }`}
            >
              Register
            </button>
          </div>

          {isLogin ? <LoginForm /> : <RegisterForm />}
        </div>

        <p className="text-center mt-6 text-sm opacity-70 text-[#144736]">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
