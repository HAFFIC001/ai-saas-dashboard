"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 700 },
  { month: "Mar", users: 1200 },
  { month: "Apr", users: 900 },
  { month: "May", users: 1700 },
  { month: "Jun", users: 2400 },
];

export default function Charts() {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 mt-10">

      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        User Growth
      </h2>

      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <XAxis
              dataKey="month"
              stroke="#6B7280"
            />

            <YAxis
              stroke="#6B7280"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="users"
              stroke="#2563EB"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>
      </div>

    </div>
  );
}