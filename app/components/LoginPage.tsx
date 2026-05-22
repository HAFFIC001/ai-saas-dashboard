"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {

  const { login } = useAuth();

  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAuth = () => {

    if (!name || !email) return;

    // Clear old dashboard data for new signup
    if (isSignup) {
      localStorage.removeItem("dashboardState");
    }

    login(name, email);

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-200 w-full max-w-md">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-gray-800 mb-3">

          {isSignup ? "Create Account" : "Sign In"}

        </h1>

        <p className="text-gray-500 mb-8 text-lg">

          {isSignup
            ? "Create your AI SaaS account"
            : "Welcome back to your dashboard"}

        </p>

        {/* Form */}
        <div className="space-y-5">

          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
              w-full
              border border-gray-300
              rounded-2xl
              px-5 py-4
              outline-none
              text-gray-800
              placeholder-gray-400
              bg-white
            "
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              border border-gray-300
              rounded-2xl
              px-5 py-4
              outline-none
              text-gray-800
              placeholder-gray-400
              bg-white
            "
          />

          {/* Auth Button */}
          <button
            onClick={handleAuth}
            className="
              w-full
              bg-black
              text-white
              py-4
              rounded-2xl
              hover:opacity-90
              transition
              font-semibold
              text-lg
            "
          >

            {isSignup ? "Create Account" : "Login"}

          </button>

          {/* Toggle */}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="
              w-full
              text-gray-600
              hover:text-black
              transition
              text-sm
              mt-2
            "
          >

            {isSignup
              ? "Already have an account? Login"
              : "Don't have an account? Sign Up"}

          </button>

        </div>

      </div>

    </div>
  );
}