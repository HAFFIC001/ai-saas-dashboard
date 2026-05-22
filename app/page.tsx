"use client";

import { useState } from "react";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashboardCard from "./components/DashboardCard";
import Charts from "./components/Charts";
import AnalyticsPage from "./components/AnalyticsPage";
import DocumentsPage from "./components/DocumentsPage";
import NotificationsPage from "./components/NotificationsPage";
import ProfilePage from "./components/ProfilePage";
import SettingsPage from "./components/SettingsPage";
import HelpPage from "./components/HelpPage";
import LoginPage from "./components/LoginPage";

import { useAuth } from "./context/AuthContext";

export default function Home() {

  const { user } = useAuth();

  const [activePage, setActivePage] = useState(() => {

    if (typeof window !== "undefined") {
  
      return (
        localStorage.getItem("dashboardState")
        || "dashboard"
      );
  
    }

  
    return "dashboard";
  
  });

  useEffect(() => {

    localStorage.setItem(
      "dashboardState",
      activePage
    );
  
  }, [activePage]);
  
  // If user is not logged in
  if (!user) {
    return <LoginPage />;
  }

  const renderContent = () => {
    switch (activePage) {

      case "dashboard":
        return (
          <>

            {/* Heading */}
            <h2 className="text-5xl font-bold text-gray-800">
              Welcome Back 👋
            </h2>

            <p className="text-gray-600 mt-3 text-lg">
              Here’s your AI analytics overview.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

              <DashboardCard
                title="Revenue"
                value="$24,500"
                change="+12% this month"
              />

              <DashboardCard
                title="Users"
                value="8,421"
                change="+18% this month"
              />

              <DashboardCard
                title="AI Requests"
                value="1.2M"
                change="+32% this month"
              />

              <DashboardCard
                title="Subscriptions"
                value="1,204"
                change="+8% this month"
              />

            </div>

            {/* Charts */}
            <Charts />

          </>
        );

      case "analytics":
        return <AnalyticsPage />;

      case "documents":
        return <DocumentsPage />;

      case "notifications":
        return <NotificationsPage />;

      case "profile":
        return <ProfilePage />;

      case "settings":
        return <SettingsPage />;

      case "help":
        return <HelpPage />;

      default:
        return null;
    }
  };

  return (
    <main className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <div className="flex-1 ml-64">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <section className="p-8">

          {renderContent()}

        </section>

      </div>

    </main>
  );
}