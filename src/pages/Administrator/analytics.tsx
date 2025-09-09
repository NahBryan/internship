import Header from "@/components/header";
import React, { useState } from "react";
import {
  FaUsers,
  FaSyncAlt,
  FaDownload,
} from "react-icons/fa";
import { FiFileText } from "react-icons/fi";
import { MdMenu,MdGridView,MdOutlineAddLocation,MdOutlineAnalytics,MdOutlineSettings, MdViewAgenda} from "react-icons/md";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  XAxis,
  YAxis,
  AreaChart,
  Area,
} from "recharts";

const COLORS = {
  organic: "#16a34a",
  recyclable: "#3b82f6",
  mixed: "#f59e0b",
};

// Pie chart waste distribution
const wasteDistribution = [
  { waste_type: "organic", total_kg: 1772 },
  { waste_type: "recyclable", total_kg: 1688 },
  { waste_type: "mixed", total_kg: 1899 },
];

// Highlight top waste
const topWaste = {
  waste_type: "mixed",
  total: 169,
};

// Mock monthly breakdown (Jan → Sep)
const monthlyBreakdown = [
  { month: 1, organic: 420, recyclable: 310, mixed: 500 },
  { month: 2, organic: 380, recyclable: 295, mixed: 480 },
  { month: 3, organic: 510, recyclable: 360, mixed: 530 },
  { month: 4, organic: 600, recyclable: 400, mixed: 620 },
  { month: 5, organic: 720, recyclable: 520, mixed: 690 },
  { month: 6, organic: 680, recyclable: 510, mixed: 640 },
  { month: 7, organic: 520, recyclable: 430, mixed: 600 },
  { month: 8, organic: 700, recyclable: 640, mixed: 800 },
  { month: 9, organic: 552, recyclable: 498, mixed: 712 },
];

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function AdminAnalytics() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "/admindashboard" },
    { icon: MdOutlineAnalytics, label: "Analytics", href: "", focus: true  },
    { icon: MdOutlineAddLocation, label: "City Map", href: "/adminmap"},
    { icon: FaUsers, label: "User Management", href: "/adminmanagement" },
    { icon: MdViewAgenda, label: "Collections Management", href: "/admincollections" },
    { icon: MdOutlineSettings, label: "System Settings", href: "#" },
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
      <main className="flex-1 p-6 flex flex-col">
        {/* Header */}
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden bg-white border-b border-gray-200 p-3 flex items-center justify-between">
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
        <header className="mb-5">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Administrative Dashboard
                </h1>
                <p className="text-gray-600 font-medium mt-1">
                  Monitor city-wide waste management operations and analytics
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-white transition-colors font-medium text-gray-700">
                <FaSyncAlt className="text-sm" />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-white transition-colors font-medium text-gray-700">
                <FaDownload className="text-sm" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full hover:from-green-700 hover:to-green-800 transition-all font-medium shadow-lg hover:shadow-xl">
                <  FiFileText className="text-sm" />
                <span className="hidden sm:inline">Generate Report</span>
              </button>
            </div>
          </div>
        </header>
        <hr className="border-t border-gray-300" />
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {/* Pie Chart */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-4">Waste Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={wasteDistribution}
              dataKey="total_kg"
              nameKey="waste_type"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {wasteDistribution.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[entry.waste_type as keyof typeof COLORS]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Waste Card */}
      <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center">
        <h2 className="text-lg font-semibold mb-2">Top Waste Type</h2>
        <p className="text-4xl font-bold text-green-600">{topWaste.waste_type}</p>
        <p className="text-gray-500 text-sm">{topWaste.total} kg this period</p>
      </div>

      {/* Line Chart */}
      <div className="bg-white shadow rounded-lg p-4 col-span-1 md:col-span-2">
        <h2 className="text-lg font-semibold mb-4">Waste Trends (Jan → Sep)</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart
            data={monthlyBreakdown.map((d) => ({
              ...d,
              monthName: monthNames[d.month - 1],
            }))}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="monthName" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="organic"
              stroke={COLORS.organic}
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="recyclable"
              stroke={COLORS.recyclable}
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="mixed"
              stroke={COLORS.mixed}
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Area Chart */}
      <div className="bg-white shadow rounded-lg p-4 col-span-1 md:col-span-2">
        <h2 className="text-lg font-semibold mb-4">Cumulative Waste Trends</h2>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart
            data={monthlyBreakdown.map((d) => ({
              ...d,
              monthName: monthNames[d.month - 1],
            }))}
          >
            <defs>
              <linearGradient id="organic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.organic} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={COLORS.organic} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="recyclable" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.recyclable} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={COLORS.recyclable} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="mixed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.mixed} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={COLORS.mixed} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="monthName" />
            <YAxis />
            <CartesianGrid strokeDasharray="3 3" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="organic"
              stackId="1"
              stroke={COLORS.organic}
              fill="url(#organic)"
            />
            <Area
              type="monotone"
              dataKey="recyclable"
              stackId="1"
              stroke={COLORS.recyclable}
              fill="url(#recyclable)"
            />
            <Area
              type="monotone"
              dataKey="mixed"
              stackId="1"
              stroke={COLORS.mixed}
              fill="url(#mixed)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
      </main>
    </div>
  );
}