import Header from "@/components/header";
import React, { useState } from "react";
import { FaSearchLocation } from "react-icons/fa";
import {
  MdHome,
  MdCalendarMonth,
  MdRecycling,
  MdPlace,
  MdChat,
  MdWarning,
  MdMenu,
  MdMail,
  MdDescription,
} from "react-icons/md";
export default function CitizenIssue() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = [
    { icon: MdHome, label: "Home", href: "/citizenportal" },
    { icon: MdCalendarMonth, label: "Schedule", href: "/citizenschedule" },
    { icon: MdWarning, label: "Report Issue", href: "", focus: true },
    {
      icon: FaSearchLocation,
      label: "Map - MyCollection",
      href: "/citizenmap",
    },
    { icon: MdRecycling, label: "Recycling Info", href: "#" },
    { icon: MdMail, label: "Contact", href: "#" },
  ];
  const reports = [
    {
      id: 1,
      type: "Missed Collection",
      description: "Recycling bin not collected on Wednesday",
      response: "Collection completed on Thursday morning",
      status: "Resolved",
      date: "15/01/2025",
      icon: MdWarning,
      statusColor: "green",
    },
    {
      id: 2,
      type: "Damaged Bin",
      description: "Organic waste bin has a crack on the side",
      response: "Replacement scheduled for this week",
      status: "In Progress",
      date: "16/01/2025",
      icon: MdWarning,
      statusColor: "yellow",
    },
  ];

  const issueTypes = [
    {
      icon: MdPlace,
      title: "Illegal Dumping",
      color: "red",
      bgGradient: "from-red-50 to-red-100",
      iconColor: "text-red-500",
    },
    {
      icon: MdWarning,
      title: "Missed Collection",
      color: "yellow",
      bgGradient: "from-yellow-50 to-yellow-100",
      iconColor: "text-yellow-500",
    },
    {
      icon: MdChat,
      title: "General Inquiry",
      color: "blue",
      bgGradient: "from-blue-50 to-blue-100",
      iconColor: "text-blue-500",
    },
    {
      icon: MdDescription,
      title: "Other",
      color: "gray",
      bgGradient: "from-gray-50 to-gray-100",
      iconColor: "text-gray-500",
    },
  ];
  return (
    <div className="flex min-h-screen bg-gray-100 transition-all duration-200">
      {/* Sidebar */}
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <Header isMobileMenuOpen={isMobileMenuOpen} navItems={navItems} />
      {/* Main Content */}
      <main className="flex-1 lg:p-6 md:p-6">
        {/* Header */}
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden bg-white border-b border-gray-200 p-3 flex items-center justify-between rounded-b-2xl">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <MdMenu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">CITYCLEAN Dashboard</h1>
          <div className="w-10"></div>
        </div>
        <header className="flex justify-between items-center mb-5">
          <div>
            <h1 className="text-2xl font-bold">Citizen Portal</h1>
            <p className="text-gray-500">
              Manage your waste collection and report issues
            </p>
          </div>
          <button className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">
            + Report Issue
          </button>
        </header>
        <hr className="border-t border-gray-300 my-4" />
        {/* Report an Issue */}
        <section className="mb-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Report an Issue
            </h2>
            <p className="text-gray-600 font-medium">
              Help us improve waste collection services in your area
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {issueTypes.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`group p-6 bg-gradient-to-br ${item.bgGradient} rounded-2xl shadow-lg hover:shadow-xl cursor-pointer text-center transition-all duration-300 transform hover:scale-105 border border-white/50`}
                >
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 bg-white rounded-xl shadow-md group-hover:shadow-lg transition-shadow">
                      <Icon className={`text-4xl ${item.iconColor}`} />
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </section>

        {/* Reports Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Your Reports
            </h2>
            <p className="text-gray-600 font-medium">
              Track the status of your submitted issues
            </p>
          </div>

          <div className="space-y-6">
            {reports.map((report) => {
              const Icon = report.icon;
              return (
                <div
                  key={report.id}
                  className="group bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100/50"
                >
                  <div className="flex items-start gap-6">
                    <div className="p-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl">
                      <Icon className="text-3xl text-yellow-600" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-xl font-bold text-gray-800 mb-1">
                            {report.type}
                          </h4>
                          <p className="text-gray-600 font-medium">
                            {report.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`px-4 py-2 rounded-full text-sm font-bold ${
                              report.statusColor === "green"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {report.status}
                          </span>
                          <p className="text-sm text-gray-500 mt-2 font-medium">
                            {report.date}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
