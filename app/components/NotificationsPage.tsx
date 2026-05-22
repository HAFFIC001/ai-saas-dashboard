"use client";

import {
  Bell,
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Users,
  Bot,
  MoreVertical,
} from "lucide-react";

const notifications = [
  {
    title: "New user registered",
    description: "12 new users joined today.",
    time: "2 min ago",
    type: "users",
    unread: true,
  },
  {
    title: "Payment received",
    description: "Stripe payment of $2,400 completed.",
    time: "15 min ago",
    type: "payment",
    unread: true,
  },
  {
    title: "AI processing completed",
    description: "Batch AI request finished successfully.",
    time: "1 hour ago",
    type: "ai",
    unread: false,
  },
  {
    title: "Server warning detected",
    description: "High CPU usage on production server.",
    time: "2 hours ago",
    type: "alert",
    unread: true,
  },
  {
    title: "Backup completed",
    description: "Database backup finished successfully.",
    time: "5 hours ago",
    type: "success",
    unread: false,
  },
];

export default function NotificationsPage() {
  const getIcon = (type: string) => {
    switch (type) {
      case "users":
        return <Users size={24} className="text-blue-600" />;

      case "payment":
        return <CreditCard size={24} className="text-green-600" />;

      case "ai":
        return <Bot size={24} className="text-purple-600" />;

      case "alert":
        return <AlertCircle size={24} className="text-red-600" />;

      case "success":
        return <CheckCircle2 size={24} className="text-green-600" />;

      default:
        return <Bell size={24} />;
    }
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-5xl font-bold text-gray-800">
            Notifications
          </h1>

          <p className="text-gray-600 mt-3 text-lg">
            Stay updated with platform activity.
          </p>
        </div>

        <button className="bg-black text-white px-6 py-4 rounded-2xl hover:opacity-90 transition">
          Mark All Read
        </button>

      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Total Notifications
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            248
          </h2>

          <p className="text-blue-500 mt-3">
            +18 today
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Unread Alerts
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            12
          </h2>

          <p className="text-red-500 mt-3">
            Needs attention
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            System Health
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            98%
          </h2>

          <p className="text-green-500 mt-3">
            Stable performance
          </p>

        </div>

      </div>

      {/* NOTIFICATION LIST */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-gray-200">

          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Recent Activity
            </h2>

            <p className="text-gray-500 mt-2">
              Latest platform notifications
            </p>
          </div>

        </div>

        {/* Notifications */}
        <div className="divide-y divide-gray-100">

          {notifications.map((item, index) => (
            <div
              key={index}
              className={`
                flex items-center justify-between px-8 py-6 hover:bg-gray-50 transition
                ${item.unread ? "bg-blue-50/40" : ""}
              `}
            >

              {/* Left */}
              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">

                  {getIcon(item.type)}

                </div>

                <div>

                  <div className="flex items-center gap-3">

                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.title}
                    </h3>

                    {item.unread && (
                      <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                    )}

                  </div>

                  <p className="text-gray-500 mt-1">
                    {item.description}
                  </p>

                </div>

              </div>

              {/* Right */}
              <div className="flex items-center gap-6">

                <span className="text-gray-500">
                  {item.time}
                </span>

                <button>
                  <MoreVertical
                    size={22}
                    className="text-gray-500"
                  />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* ALERTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Critical Alerts */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Critical Alerts
          </h2>

          <div className="space-y-5">

            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">

              <h3 className="font-bold text-red-700">
                High CPU Usage
              </h3>

              <p className="text-red-600 mt-2">
                Production server reached 87% load.
              </p>

            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5">

              <h3 className="font-bold text-yellow-700">
                Storage Warning
              </h3>

              <p className="text-yellow-600 mt-2">
                Database storage nearing limit.
              </p>

            </div>

          </div>

        </div>

        {/* AI Activity */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            AI Activity
          </h2>

          <div className="space-y-6">

            {[
              "12,482 prompts processed",
              "98.2% response accuracy",
              "142ms average latency",
              "2.1M AI requests completed",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-gray-100 pb-4"
              >

                <span className="text-gray-700 text-lg">
                  {item}
                </span>

                <CheckCircle2
                  size={22}
                  className="text-green-600"
                />

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}