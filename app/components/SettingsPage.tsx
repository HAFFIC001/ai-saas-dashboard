"use client";

import {
  Bell,
  Shield,
  Moon,
  Globe,
  Lock,
  Database,
  CheckCircle2,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>

        <h1 className="text-5xl font-bold text-gray-800">
          Settings
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Manage your platform preferences and account settings.
        </p>

      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Notifications */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <div className="flex items-center gap-4 mb-6">

            <Bell size={30} className="text-black" />

            <h2 className="text-3xl font-bold text-gray-800">
              Notifications
            </h2>

          </div>

          <div className="space-y-5">

            {[
              "Email Notifications",
              "Push Notifications",
              "Weekly Reports",
              "AI Alerts",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between"
              >

                <span className="text-lg text-gray-700">
                  {item}
                </span>

                <div className="w-14 h-8 bg-black rounded-full flex items-center px-1">
                  <div className="w-6 h-6 bg-white rounded-full ml-auto"></div>
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Security */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <div className="flex items-center gap-4 mb-6">

            <Shield size={30} className="text-black" />

            <h2 className="text-3xl font-bold text-gray-800">
              Security
            </h2>

          </div>

          <div className="space-y-5">

            {[
              "Two-Factor Authentication",
              "Device Verification",
              "Login Alerts",
              "Encrypted Backup",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between"
              >

                <span className="text-lg text-gray-700">
                  {item}
                </span>

                <CheckCircle2
                  size={24}
                  className="text-green-500"
                />

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Preferences */}
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Preferences
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="flex items-center justify-between border-b border-gray-100 pb-5">

            <div className="flex items-center gap-4">

              <Moon size={24} />

              <span className="text-lg text-gray-700">
                Dark Mode
              </span>

            </div>

            <div className="w-14 h-8 bg-gray-300 rounded-full flex items-center px-1">
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>

          </div>

          <div className="flex items-center justify-between border-b border-gray-100 pb-5">

            <div className="flex items-center gap-4">

              <Globe size={24} />

              <span className="text-lg text-gray-700">
                Language
              </span>

            </div>

            <span className="font-semibold text-gray-800">
              English
            </span>

          </div>

          <div className="flex items-center justify-between border-b border-gray-100 pb-5">

            <div className="flex items-center gap-4">

              <Lock size={24} />

              <span className="text-lg text-gray-700">
                Privacy Mode
              </span>

            </div>

            <span className="font-semibold text-green-600">
              Enabled
            </span>

          </div>

          <div className="flex items-center justify-between border-b border-gray-100 pb-5">

            <div className="flex items-center gap-4">

              <Database size={24} />

              <span className="text-lg text-gray-700">
                Cloud Sync
              </span>

            </div>

            <span className="font-semibold text-blue-600">
              Active
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}