import Header from "@/components/header";
import React, { useState } from "react";
import {
  MdGridView,
  MdLibraryBooks,
MdAirportShuttle,
MdAssignment,
MdMenu,
MdStar,
MdStarHalf,
MdPhone,
MdRefresh,
MdArrowDropUp,
MdTrolley,
MdLibraryAdd
} from "react-icons/md";
export default function CollectorDashboard() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  MdLibraryAdd
  const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "" , focus: true },
    { icon: MdLibraryBooks, label: "My Collections", href: "/collectorcollections" },
    { icon: MdLibraryAdd, label: "City Collections", href: "/collectorcitycollections" },
    { icon: MdAirportShuttle, label: "Vehicle Status", href: "#" },
    { icon: MdAssignment, label: "Reports", href: "#" },
  ];
  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800 transition-all duration-200">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <Header isMobileMenuOpen={isMobileMenuOpen} navItems={navItems} />
      {/* Main */}
      <main className="flex-1 lg:p-6 md:p-6 flex flex-col">
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-b-2xl">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <MdMenu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">CITYCLEAN Dashboard</h1>
          <div className="w-10"></div>
        </div>
        {/* Header */}
        <header className="flex justify-between items-center gap-2">
          <div>
            <h2 className="text-2xl font-bold">Collection Dashboard</h2>
          <p className="text-gray-500 mb-6">
          Manage your daily collection tasks and track performance
        </p>
          </div>
          <div className="flex gap-2">
            <button className=" border-2 flex items-center gap-2 px-2 py-2 bg-gray-200 rounded-full hover:bg-gray-300 text-sm">
              <MdRefresh /> 
                <span className="hidden sm:inline">Refresh</span>
            </button>
            <button className="flex items-center gap-2 px-2 py-2 bg-gray-200 border-2 rounded-full hover:bg-gray-300 text-sm">
              <MdPhone /> 
                <span className="hidden sm:inline">Call Dispatch</span>
            </button>
          </div>
        </header>
        <hr className="border-t border-gray-300 my-4" />
        

        {/* Performance Summary */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Collection History</h3>
          <div className="grid grid-cols-3 md:grid-cols-3 gap-4 ">
            <div className="p-4 bg-white shadow text-center items-center rounded-lg p-6">
              <h4 className="font-semibold">This Week</h4>
              <div className="text-2xl font-bold mt-2">25</div>
              <p className="text-sm text-gray-500">Collections Completed</p>
              <div className="text-green-600 text-sm mt-2 flex gap-1 justify-center">
                <MdArrowDropUp /> +9% vs last week
              </div>
            </div>
            <div className="p-4 bg-white shadow text-center items-center rounded-lg p-6">
              <h4 className="font-semibold">Best Performance</h4>
              <MdTrolley className="text-yellow-500 text-3xl mx-auto my-2" />
              <div className="text-2xl font-bold">96%</div>
              <p className="text-sm text-gray-500">Efficiency Record</p>
            </div>
            <div className="p-4 bg-white rounded shadow text-center items-center rounded-lg p-6">
              <h4 className="font-semibold">Customer Rating</h4>
              <div className="flex justify-center text-yellow-500 my-2">
                <MdStar /><MdStar /><MdStar /><MdStar /><MdStarHalf />
              </div>
              <div className="text-2xl font-bold">4.7</div>
              <p className="text-sm text-gray-500">Average rating</p>
            </div>
          </div>
        </section>

        {/* Recent Collections */}
        <section>
          <h3 className="text-lg font-semibold mb-2">Recent Collections</h3>
          <p className="text-sm text-gray-500 mb-4">
            Your performance over the last 5 days
          </p>
          <div className="space-y-3">
            {[
              { date: "20/08/2025", info: "20 collections • 98% efficiency", rating: 4.8, status: "On Time" },
              { date: "19/08/2025", info: "05 collections • 91% efficiency", rating: 4.5, status: "On Time" },
              { date: "18/08/2025", info: "15 collections • 94% efficiency", rating: 4.9, status: "Delayed" },
              { date: "17/08/2025", info: "09 collections • 88% efficiency", rating: 4.5, status: "On Time" },
              { date: "16/08/2025", info: "15 collections • 93% efficiency", rating: 4.7, status: "On Time" },
            ].map((c, idx) => (
              <div key={idx} className="flex justify-between items-center p-4 bg-white rounded shadow">
                <div>
                  <strong>{c.date}</strong>
                  <p className="text-sm text-gray-500">{c.info}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-500">
                    <MdStar /><MdStar /><MdStar /><MdStar /><MdStarHalf />
                  </div>
                  <span>{c.rating}</span>
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-semibold ${
                      c.status === "On Time"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
