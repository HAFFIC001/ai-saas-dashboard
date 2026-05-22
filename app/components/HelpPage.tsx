"use client";

import {
  HelpCircle,
  MessageSquare,
  Mail,
  Phone,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

export default function HelpPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>

        <h1 className="text-5xl font-bold text-gray-800">
          Help & Support
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Find answers and contact support.
        </p>

      </div>

      {/* Support Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <MessageSquare
            size={40}
            className="text-black"
          />

          <h2 className="text-2xl font-bold text-gray-800 mt-6">
            Live Chat
          </h2>

          <p className="text-gray-500 mt-3">
            Connect instantly with support agents.
          </p>

          <button className="mt-6 bg-black text-white px-5 py-3 rounded-2xl">
            Start Chat
          </button>

        </div>

        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <Mail
            size={40}
            className="text-black"
          />

          <h2 className="text-2xl font-bold text-gray-800 mt-6">
            Email Support
          </h2>

          <p className="text-gray-500 mt-3">
            Reach us anytime through email.
          </p>

          <button className="mt-6 bg-black text-white px-5 py-3 rounded-2xl">
            Send Email
          </button>

        </div>

        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <Phone
            size={40}
            className="text-black"
          />

          <h2 className="text-2xl font-bold text-gray-800 mt-6">
            Call Support
          </h2>

          <p className="text-gray-500 mt-3">
            Talk directly with our support team.
          </p>

          <button className="mt-6 bg-black text-white px-5 py-3 rounded-2xl">
            Contact Now
          </button>

        </div>

      </div>

      {/* FAQ */}
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

        <div className="flex items-center gap-4 mb-8">

          <HelpCircle size={32} />

          <h2 className="text-3xl font-bold text-gray-800">
            Frequently Asked Questions
          </h2>

        </div>

        <div className="space-y-6">

          {[
            "How do I upgrade my subscription?",
            "How can I reset my password?",
            "How do I connect GitHub?",
            "How does AI analytics work?",
          ].map((question, index) => (
            <div
              key={index}
              className="border-b border-gray-100 pb-5"
            >

              <div className="flex items-center justify-between">

                <p className="text-lg font-medium text-gray-800">
                  {question}
                </p>

                <CheckCircle2
                  size={22}
                  className="text-green-500"
                />

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* Documentation */}
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

        <div className="flex items-center gap-4 mb-8">

          <BookOpen size={32} />

          <h2 className="text-3xl font-bold text-gray-800">
            Documentation
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {[
            "API Documentation",
            "Developer Guide",
            "Platform Setup",
            "AI Integration",
          ].map((doc, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-2xl p-6 hover:bg-gray-200 transition cursor-pointer"
            >

              <h3 className="text-xl font-semibold text-gray-800">
                {doc}
              </h3>

              <p className="text-gray-500 mt-2">
                Learn more about {doc.toLowerCase()}.
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}