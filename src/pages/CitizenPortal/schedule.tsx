import Header from "@/components/header";
import apiClient from "@/components/utils/apiclient";
import React, { useState,useEffect } from "react";
import { FaSearchLocation } from "react-icons/fa";
import {
  MdHome,
  MdRecycling,
  MdMenu,
  MdCalendarMonth,
  MdMail,
  MdOutlineReportProblem,
} from "react-icons/md";
interface Schedule {
  id: number;
  citizen_id: number;
  day_of_week: string;
  time_slot: string;
  waste_type: string;
  status: string;
}
export default function CitizenSchedule() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);


  // Filters
  const [dayFilter, setDayFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [wasteTypeFilter, setWasteTypeFilter] = useState("All");

  useEffect(() => {
    async function fetchSchedules() {
      try {
        const response = await apiClient.get("/citizen/schedules"); // Replace with your API
        setSchedules(response.data || []);
      } catch (error) {
        console.error("Error fetching schedules:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchSchedules();
  }, []);

  // Filter schedules
  const filteredSchedules = schedules.filter((sch) => {
    const matchesDay = dayFilter === "All" || sch.day_of_week === dayFilter;
    const matchesStatus = statusFilter === "All" || sch.status === statusFilter;
    const matchesWaste = wasteTypeFilter === "All" || sch.waste_type === wasteTypeFilter;
    return matchesDay && matchesStatus && matchesWaste;
  });

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  if (schedules.length === 0) return <div className="p-6 text-gray-500">No schedules found.</div>;

  const navItems = [
    { icon: MdHome, label: "Dashboard", href: "/citizenportal" },
    { icon: MdCalendarMonth, label: "Schedule", href: "", focus: true },
    {
      icon: MdOutlineReportProblem,
      label: "Report Issue",
      href: "/citizenissue",
    },
    {
      icon: FaSearchLocation,
      label: "Map - MyCollection",
      href: "/citizenmap",
    },
    { icon: MdRecycling, label: "Recycling Info", href: "" },
    { icon: MdMail, label: "Contact", href: "#" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800 transition-all duration-200">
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
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Citizen Portal</h1>
            <p className="text-gray-500">
              Manage your waste collection and report issues
            </p>
          </div>
          <button className="flex items-center gap-1 px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">
            + Report Issue
          </button>
        </header>
        <hr className="border-t border-gray-300 my-4" />

        {/* Collection Schedule */}
        <section className="bg-white rounded-sm p-2">
          <h1 className="text-2xl font-bold mb-4">My Collection Schedule</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <select
          value={dayFilter}
          onChange={(e) => setDayFilter(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="All">All Days</option>
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">Wednesday</option>
          <option value="Thursday">Thursday</option>
          <option value="Friday">Friday</option>
          <option value="Saturday">Saturday</option>
          <option value="Sunday">Sunday</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="All">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select
          value={wasteTypeFilter}
          onChange={(e) => setWasteTypeFilter(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="All">All Waste Types</option>
          <option value="mixed">Mixed</option>
          <option value="organic">Organic</option>
          <option value="recyclable">Recyclable</option>
        </select>
      </div>

      {/* Schedule Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Day</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Time</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Waste Type</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredSchedules.map((sch) => (
              <tr key={sch.id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2">{sch.day_of_week}</td>
                <td className="px-4 py-2">{sch.time_slot}</td>
                <td className="px-4 py-2 capitalize">{sch.waste_type}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      sch.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {sch.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSchedules.length === 0 && (
          <div className="p-4 text-gray-500 text-center">No matching schedules found.</div>
        )}
      </div>
        </section>
      </main>
    </div>
  );
}
