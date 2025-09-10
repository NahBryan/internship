import Header from "@/components/header";
import { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";
import {
  FiRefreshCw,
  FiDownload,
  FiFileText,
  FiAlertCircle,
  FiInfo,
} from "react-icons/fi";
import { MdMenu,MdGridView, MdOutlineAnalytics, MdOutlineAddLocation, MdOutlineSettings, MdViewAgenda } from "react-icons/md";
export default function AdminDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);  
const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "", focus: true },
    { icon: MdOutlineAnalytics, label: "Analytics", href: "/adminanalytics" },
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
      <main className="flex-1 lg:p-6 md:p-6">
        {/* Header */}
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden bg-white border-b border-gray-200 p-2 flex items-center justify-between rounded-b-2xl">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <MdMenu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">CITYCLEAN A-Dashboard</h1>
          <div className="w-10"></div>
        </div>
      {/* Main Content */}
      <div className="flex-1 bg-gray-100 lg:ml-0 min-h-screen">
        {/* Header */}
        <div className="bg-white shadow-sm px-4 lg:px-8 py-4 lg:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="lg:ml-0 md:ml-6">
                <h1 className="text-md lg:text-2xl font-bold text-gray-900">
                  Administrative Dashboard
                </h1>
                <p className="text-gray-500 text-sm lg:text-base">
                  Monitor city-wide waste management operations and analytics
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 lg:space-x-3">
              <button className="hidden sm:flex items-center space-x-2 px-3 lg:px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200 text-sm">
                <FiRefreshCw className="w-4 h-4" />
                <span className="hidden lg:inline">Refresh</span>
              </button>
              <button className="hidden sm:flex items-center space-x-2 px-3 lg:px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200 text-sm">
                <FiDownload className="w-4 h-4" />
                <span className="hidden lg:inline">Export</span>
              </button>
              <button className="flex items-center space-x-2 px-3 lg:px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm">
                <FiFileText className="w-4 h-4" />
                <span className="hidden sm:inline">Generate</span>
                <span className="hidden lg:inline">Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-4 lg:p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-8">
            {/* Total Collections */}
            <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-gray-500 text-sm font-medium">
                  Total Collections
                </h3>
                <FiRefreshCw className="w-5 lg:w-6 h-5 lg:h-6 text-gray-400" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                358kg
              </div>
              <div className="text-green-500 text-sm font-medium">
                +15.3% this month
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Open Issues */}
            <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-gray-500 text-sm font-medium">
                  Open Issues
                </h3>
                <FiAlertCircle className="w-5 lg:w-6 h-5 lg:h-6 text-gray-400" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                8
              </div>
              <div className="flex items-center text-sm text-red-500">
                <FiInfo className="w-4 h-4 mr-1" />
                2 high priority
              </div>
            </div>

            {/* Server Maintenance Alert */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 lg:p-6">
              <div className="flex items-start space-x-3">
                <FiAlertCircle className="w-6 h-6 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-yellow-800">
                    Server maintenance scheduled for tomorrow at 2 AM
                  </h4>
                  <p className="text-sm text-yellow-700 mt-1">(1 hour ago)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </main>
    </div>
  );
}
