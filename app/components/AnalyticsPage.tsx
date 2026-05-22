"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 7000 },
  { month: "Mar", revenue: 12000 },
  { month: "Apr", revenue: 9000 },
  { month: "May", revenue: 17000 },
  { month: "Jun", revenue: 24000 },
];

const trafficData = [
  { name: "Organic", value: 45 },
  { name: "Social", value: 25 },
  { name: "Ads", value: 20 },
  { name: "Referral", value: 10 },
];

const COLORS = [
  "#111827",
  "#2563EB",
  "#60A5FA",
  "#93C5FD",
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">

      {/* TOP STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">
          <p className="text-gray-500 text-lg">
            Total Revenue
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            $124K
          </h2>

          <p className="text-green-500 mt-3 text-lg">
            +18% increase
          </p>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">
          <p className="text-gray-500 text-lg">
            Active Users
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            12.4K
          </h2>

          <p className="text-green-500 mt-3 text-lg">
            +12% increase
          </p>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">
          <p className="text-gray-500 text-lg">
            Conversion Rate
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            4.8%
          </h2>

          <p className="text-green-500 mt-3 text-lg">
            +6% increase
          </p>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">
          <p className="text-gray-500 text-lg">
            AI Requests
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            2.1M
          </h2>

          <p className="text-green-500 mt-3 text-lg">
            +28% increase
          </p>
        </div>

      </div>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <div className="flex items-center justify-between mb-8">

            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                Revenue Overview
              </h2>

              <p className="text-gray-500 mt-2">
                Monthly revenue performance
              </p>
            </div>

            <button className="bg-black text-white px-5 py-3 rounded-xl">
              Export
            </button>

          </div>

          <div className="w-full h-[400px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={revenueData}>

                <XAxis
                  dataKey="month"
                  stroke="#6B7280"
                />

                <YAxis
                  stroke="#6B7280"
                />

                <Tooltip />

                <Bar
                  dataKey="revenue"
                  fill="#111827"
                  radius={[12, 12, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-800">
            Traffic Sources
          </h2>

          <p className="text-gray-500 mt-2">
            User acquisition channels
          </p>

          <div className="h-[300px] mt-8">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >

                  {trafficData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* LOWER SECTION */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Recent Transactions */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <div className="flex items-center justify-between mb-8">

            <h2 className="text-3xl font-bold text-gray-800">
              Recent Transactions
            </h2>

            <button className="text-sm text-blue-600 font-semibold">
              View All
            </button>

          </div>

          <div className="space-y-6">

            {[
              {
                name: "OpenAI API",
                amount: "$2,400",
                status: "Completed",
              },
              {
                name: "Vercel Pro",
                amount: "$480",
                status: "Completed",
              },
              {
                name: "AWS Hosting",
                amount: "$1,200",
                status: "Pending",
              },
              {
                name: "Stripe Payment",
                amount: "$3,100",
                status: "Completed",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-gray-100 pb-4"
              >

                <div>
                  <p className="font-semibold text-gray-800">
                    {item.name}
                  </p>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.status}
                  </p>
                </div>

                <p className="font-bold text-gray-800">
                  {item.amount}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            System Metrics
          </h2>

          <div className="space-y-7">

            {[
              { label: "Server Load", value: "64%" },
              { label: "API Response", value: "142ms" },
              { label: "Database Usage", value: "72%" },
              { label: "AI Processing", value: "Optimal" },
              { label: "Network Health", value: "98%" },
            ].map((metric, index) => (
              <div
                key={index}
                className="flex items-center justify-between"
              >

                <span className="text-gray-600 text-lg">
                  {metric.label}
                </span>

                <span className="font-bold text-gray-800 text-xl">
                  {metric.value}
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}