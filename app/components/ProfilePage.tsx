"use client";

import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Edit,
  CheckCircle2,
} from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">

      {/* TOP PROFILE CARD */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-10">

        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">

          {/* Left */}
          <div className="flex items-center gap-6">

            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-black text-white flex items-center justify-center text-5xl font-bold">
              A
            </div>

            {/* Info */}
            <div>

              <div className="flex items-center gap-3">

                <h1 className="text-5xl font-bold text-gray-800">
                  Aryan Gupta
                </h1>

                <CheckCircle2
                  size={28}
                  className="text-blue-600"
                />

              </div>

              <p className="text-2xl text-gray-600 mt-3">
                Frontend Developer
              </p>

              <div className="flex flex-wrap gap-6 mt-6 text-gray-600">

                <div className="flex items-center gap-2">
                  <Mail size={18} />
                  aryan@example.com
                </div>

                <div className="flex items-center gap-2">
                  <Phone size={18} />
                  +91 98765 43210
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  Bangalore, India
                </div>

              </div>

            </div>

          </div>

          {/* Right */}
          <button className="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-2xl hover:opacity-90 transition">

            <Edit size={20} />

            Edit Profile

          </button>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Projects
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            24
          </h2>

          <p className="text-green-500 mt-3">
            +4 this month
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Followers
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            12.8K
          </h2>

          <p className="text-blue-500 mt-3">
            +1.2K growth
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Repositories
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            86
          </h2>

          <p className="text-purple-500 mt-3">
            Active projects
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Experience
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            3Y
          </h2>

          <p className="text-orange-500 mt-3">
            Frontend Engineering
          </p>

        </div>

      </div>

      {/* LOWER GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Skills */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Skills
          </h2>

          <div className="flex flex-wrap gap-4">

            {[
              "React",
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "Firebase",
              "iOS Development",
              "UI/UX",
              "REST APIs",
              "Figma",
            ].map((skill, index) => (
              <div
                key={index}
                className="px-5 py-3 rounded-2xl bg-gray-100 text-gray-800 font-medium"
              >
                {skill}
              </div>
            ))}

          </div>

        </div>

        {/* Connected Accounts */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Connected Accounts
          </h2>

          <div className="space-y-6">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">


                <div>
                  <p className="font-semibold text-gray-800">
                    GitHub
                  </p>

                  <p className="text-gray-500">
                    Connected
                  </p>
                </div>

              </div>

              <CheckCircle2
                size={24}
                className="text-green-500"
              />

            </div>

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">



                <div>
                  <p className="font-semibold text-gray-800">
                    LinkedIn
                  </p>

                  <p className="text-gray-500">
                    Connected
                  </p>
                </div>

              </div>

              <CheckCircle2
                size={24}
                className="text-green-500"
              />

            </div>

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">

                <Globe
                  size={28}
                  className="text-black"
                />

                <div>
                  <p className="font-semibold text-gray-800">
                    Portfolio
                  </p>

                  <p className="text-gray-500">
                    Connected
                  </p>
                </div>

              </div>

              <CheckCircle2
                size={24}
                className="text-green-500"
              />

            </div>

          </div>

        </div>

      </div>

      {/* ACTIVITY */}
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-bold text-gray-800">
              Recent Activity
            </h2>

            <p className="text-gray-500 mt-2">
              Latest profile activity
            </p>

          </div>

        </div>

        <div className="space-y-6">

          {[
            "Updated dashboard analytics UI",
            "Uploaded new project assets",
            "Connected GitHub account",
            "Completed AI SaaS dashboard",
            "Updated profile information",
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-5 border-b border-gray-100 pb-5"
            >

              <div className="w-4 h-4 rounded-full bg-black"></div>

              <div>

                <p className="text-lg font-medium text-gray-800">
                  {activity}
                </p>

                <p className="text-gray-500 mt-1">
                  {index + 1} hour ago
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}