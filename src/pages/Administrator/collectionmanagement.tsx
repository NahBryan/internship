import { useEffect, useState, useRef } from "react";
import { FaSearch, FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";
import {
  MdGridView,
  MdOutlineAnalytics,
  MdOutlineSettings,
  MdMenu,
  MdCheck,
  MdDoDisturbAlt,
  MdViewAgenda,
  MdOutlineAddLocation,
} from "react-icons/md";
import { DownloadTableExcel } from "react-export-table-to-excel";
import apiClient from "@/components/utils/apiclient";

export default function AdminCollectionsManagement() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [wasteFilter, setWasteFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [collections, setCollections] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const tableRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [statsData, setStatsData] = useState({
      total_waste: 0,
      collected_waste: 0,
      pending_collections: 0,
      avg_collection_time: 0,
    });
  // Fetch collections
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiClient.get(
          `/admin/reports?page=${currentPage}`
        );
        const data = response?.data?.data || [];
        setCollections(data);
        setTotalPages(response?.data?.last_page || 1);
      } catch (err) {
        console.error("Error fetching collections:", err);
        setCollections([]);
        setTotalPages(1);
      }
      try {
        await apiClient
          .get("/analytics/kpis")
          .then((response) => {
            setStatsData(response.data);
          })
          .catch((error) => {
            console.error(error?.message);
          });
      } catch (error) {}
    };
    fetchData();
  }, [currentPage]);
  function toDate(dateString?: string): string {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  }
  // Filter collections safely
  const filteredCollections = (collections || []).filter((col) => {
    const statusMatch = statusFilter === "All" || col.status === statusFilter;
    const wasteMatch = wasteFilter === "All" || col.waste_type === wasteFilter;
    const searchMatch =
      (col.address || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (col.id?.toString() || "").includes(searchTerm);
    return statusMatch && wasteMatch && searchMatch;
  });
  const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "/admindashboard" },
    { icon: MdOutlineAnalytics, label: "Analytics", href: "/adminanalytics" },
    { icon: MdOutlineAddLocation, label: "City Map", href: "/adminmap" },
    { icon: FaUsers, label: "User Management", href: "/adminmanagement" },
    {
      icon: MdViewAgenda,
      label: "Collections Management",
      href: "",
      focus: true,
    },
    { icon: MdOutlineSettings, label: "System Settings", href: "#" },
  ];
  const stats = [
    {
      value: statsData.total_waste,
      title: "Waste Statistics",
      subtitle: "Total waste",
    },
    {
      value: statsData.collected_waste,
      title: "All Collected Waste",
      subtitle: "Total Colleceted waste",
    },
    {
      value: statsData.pending_collections,
      title: "All Pending Waste",
      subtitle: "Total Pending Collections",
    },
    {
      value: statsData.avg_collection_time,
      title: "Average Collection Time",
      subtitle: "ACT",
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
      <main className="flex-1 lg:p-6 md:p-6">
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden bg-white border-b border-gray-200 p-3 flex items-center justify-between rounded-b-2xl">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <MdMenu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">CITYCLEAN A-Dashboard</h1>
          <div className="w-10"></div>
        </div>
        <header className="flex items-center justify-between mb-3 p-3">
          <h1 className="text-xl font-bold">Collections Management</h1>
        </header>
        <hr className="border-t border-gray-300" />
        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-2 mb-8 p-2">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white shadow p-4 rounded text-center">
              <div className="text-xl md:text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-600 text-sm md:text-base">
                {stat.title}
              </div>
              <div className="text-xs text-gray-400">{stat.subtitle}</div>
            </div>
          ))}
        </div>
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6 mt-1">
          <div className="relative flex-1 max-w-xs">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by address or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="All">All Status</option>
            <option value="assigned">Assigned</option>
            <option value="collected">Collected</option>
            <option value="unassigned">Unassigned</option>
          </select>

          <select
            value={wasteFilter}
            onChange={(e) => setWasteFilter(e.target.value)}
            className="px-3 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="All">All Waste Types</option>
            <option value="recyclable">Recyclable</option>
            <option value="organic">Organic</option>
            <option value="mixed">Mixed</option>
          </select>
        </div>

        {/* Collections Table */}
        <div className="bg-white shadow rounded divide-y" ref={tableRef}>
          {filteredCollections.length > 0 ? (
            filteredCollections.map((col) => (
              <div
                key={col.id}
                className="flex gap-3 items-center justify-between px-4 py-3 hover:bg-gray-50 hover:scale-[1.01] transition-transform"
              >
                <div className="flex-1">
                  <div className="font-semibold">
                    #{col.id} - {col.address || "No address"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {col.waste_type} - {col.quantity_kg}kg - XAF{" "}
                    {col.amount_due}
                  </div>
                </div>
                <div
                  className={`flex items-center gap-2 text-sm font-medium rounded-full p-1 px-3 text-white ${col.status === "collected" ? "bg-green-500" : "bg-yellow-500"}`}
                >
                  {col.status === "collected" ? (
                    <MdCheck />
                  ) : (
                    <MdDoDisturbAlt />
                  )}{" "}
                  {col.status || "Unknown"}
                </div>
                <div className="text-xs text-gray-500">
                  Signaled On {toDate(col.updated_at) || "N/A"}
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-gray-500 text-sm text-center">
              No collections found.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            Previous
          </Button>
          <span className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next
          </Button>
        </div>

        {/* Export */}
        <DownloadTableExcel
          filename="CollectionsData"
          sheet="Collections"
          currentTableRef={tableRef.current}
        >
          <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Export to Excel
          </button>
        </DownloadTableExcel>
      </main>
    </div>
  );
}
