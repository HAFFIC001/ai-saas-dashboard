"use client";

import {
  FileText,
  FileSpreadsheet,
  FileImage,
  FileCode,
  Upload,
  MoreVertical,
} from "lucide-react";

const documents = [
  {
    name: "AI_Report_Q2.pdf",
    type: "PDF Document",
    size: "2.4 MB",
    date: "May 22, 2026",
    status: "Completed",
    icon: FileText,
  },
  {
    name: "Revenue_Data.xlsx",
    type: "Spreadsheet",
    size: "1.1 MB",
    date: "May 20, 2026",
    status: "Processing",
    icon: FileSpreadsheet,
  },
  {
    name: "Dashboard_UI.png",
    type: "Image File",
    size: "5.8 MB",
    date: "May 18, 2026",
    status: "Completed",
    icon: FileImage,
  },
  {
    name: "API_Integration.tsx",
    type: "Code File",
    size: "320 KB",
    date: "May 17, 2026",
    status: "Draft",
    icon: FileCode,
  },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-8">

      {/* TOP SECTION */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-5xl font-bold text-gray-800">
            Documents
          </h1>

          <p className="text-gray-600 mt-3 text-lg">
            Manage your uploaded files and assets.
          </p>
        </div>

        <button className="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-2xl hover:opacity-90 transition">

          <Upload size={20} />

          Upload File

        </button>

      </div>

      {/* STORAGE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Total Storage
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            128 GB
          </h2>

          <p className="text-green-500 mt-3">
            +12GB this month
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Uploaded Files
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            842
          </h2>

          <p className="text-blue-500 mt-3">
            24 added today
          </p>

        </div>

        <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">

          <p className="text-gray-500 text-lg">
            Shared Documents
          </p>

          <h2 className="text-5xl font-bold text-gray-800 mt-4">
            164
          </h2>

          <p className="text-purple-500 mt-3">
            18 active shares
          </p>

        </div>

      </div>

      {/* DOCUMENTS TABLE */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-gray-200">

          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Recent Files
            </h2>

            <p className="text-gray-500 mt-2">
              Latest uploaded documents
            </p>
          </div>

        </div>

        {/* Table */}
        <div className="divide-y divide-gray-100">

          {documents.map((doc, index) => {
            const Icon = doc.icon;

            return (
              <div
                key={index}
                className="flex items-center justify-between px-8 py-6 hover:bg-gray-50 transition"
              >

                {/* Left */}
                <div className="flex items-center gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">

                    <Icon
                      size={28}
                      className="text-gray-700"
                    />

                  </div>

                  <div>

                    <h3 className="text-lg font-semibold text-gray-800">
                      {doc.name}
                    </h3>

                    <p className="text-gray-500 mt-1">
                      {doc.type}
                    </p>

                  </div>

                </div>

                {/* Middle */}
                <div className="hidden md:block text-gray-600">
                  {doc.size}
                </div>

                <div className="hidden lg:block text-gray-600">
                  {doc.date}
                </div>

                {/* Status */}
                <div>

                  <span
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium
                      ${
                        doc.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : doc.status === "Processing"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-200 text-gray-700"
                      }
                    `}
                  >
                    {doc.status}
                  </span>

                </div>

                {/* Menu */}
                <button className="ml-4">

                  <MoreVertical
                    size={22}
                    className="text-gray-500"
                  />

                </button>

              </div>
            );
          })}

        </div>

      </div>

      {/* STORAGE USAGE */}
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

        <div className="flex items-center justify-between mb-6">

          <div>

            <h2 className="text-3xl font-bold text-gray-800">
              Storage Usage
            </h2>

            <p className="text-gray-500 mt-2">
              Current storage allocation
            </p>

          </div>

          <span className="text-2xl font-bold text-gray-800">
            78%
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">

          <div className="bg-black h-full w-[78%] rounded-full"></div>

        </div>

      </div>

    </div>
  );
}