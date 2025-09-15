import { useEffect, useState, useRef } from "react";
import { FaUsers, FaSearch, FaTrash, FaEdit } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/header";
import {
  MdGridView,
  MdOutlineAddLocation,
  MdOutlineAnalytics,
  MdOutlineSettings,
  MdMenu,
  MdViewAgenda,
} from "react-icons/md";
import { DownloadTableExcel } from "react-export-table-to-excel";
import apiClient from "@/components/utils/apiclient";

export default function AdminManagement() {
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statsData, setStatsData] = useState({
    totalCitizens: 0,
    totalCollectors: 0,
    totalCollections: 0,
    totalCollected: 0,
  });
  const tableRef = useRef(null);
  const { toast } = useToast();

  // Fetch users and stats
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch paginated users
        const response = await apiClient.get(
          `/admin/users?page=${currentPage}`
        );
        const usersData = response?.data?.data || []; // fallback to empty array
        setUsers(usersData);
        const lastPage = response?.data?.last_page || 1;
        setTotalPages(lastPage);

        // Fetch stats
        const stats = await apiClient.get("/admin/stats");
        setStatsData({
          totalCitizens: stats.data.citizens,
          totalCollectors: stats.data.collectors,
          totalCollections: stats.data.reports,
          totalCollected: stats.data.collected,
        });
      } catch (error) {
        console.error("Error fetching users or stats:", error);
        setUsers([]);
        setTotalPages(1);
      }
    };

    fetchData();
  }, [currentPage]);

  // Safe filtered users
  const filteredUsers = (users || []).filter((user) => {
    const matchesRole = roleFilter === "All" || user.role === roleFilter;
    const matchesStatus =
      statusFilter === "All" || user.status === (statusFilter === "Active");

    const userAddress = (user.address || user.name || "").toLowerCase();
    const userEmail = (user.email || "").toLowerCase();

    const matchesSearch =
      userAddress.includes(searchTerm.toLowerCase()) ||
      userEmail.includes(searchTerm.toLowerCase());

    return matchesRole && matchesStatus && matchesSearch;
  });

  const initials = (role) => {
    switch (role) {
      case "collector":
        return "CCo";
      case "admin":
        return "CA";
      default:
        return "CC";
    }
  };
  const deleteUser = async (id) => {
    await apiClient
      .delete(`/delete_user/${id}`)
      .then((response) => {
        toast({
          title: "Success !",
          variant: "success",
          description: "Successfully deleted the collection.",
        });
      })
      .catch((error) => {
        toast({
          title: "Error",
          variant: "destructive",
          description:
            "Sorry we Encountered an Error trying to delete the collection.",
        });
      });
  };
  const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "/admindashboard" },
    { icon: MdOutlineAnalytics, label: "Analytics", href: "/adminanalytics" },
    { icon: MdOutlineAddLocation, label: "City Map", href: "/adminmap" },
    { icon: FaUsers, label: "User Management", href: "", focus: true },
    {
      icon: MdViewAgenda,
      label: "Collections Management",
      href: "/admincollections",
    },
    { icon: MdOutlineSettings, label: "System Settings", href: "#" },
  ];

  const stats = [
    {
      value: statsData.totalCitizens,
      title: "Total Citizens",
      subtitle: "Active accounts",
    },
    {
      value: statsData.totalCollectors,
      title: "Collectors",
      subtitle: "Field Workers",
    },
    {
      value: statsData.totalCollections,
      title: "Collections",
      subtitle: "All Collections",
    },
    {
      value: statsData.totalCollected,
      title: "Collected Collections",
      subtitle: "Completed Collections",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 transition-all duration-200">
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <Header isMobileMenuOpen={isMobileMenuOpen} navItems={navItems} />

      <main className="flex-1 lg:p-6">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200 p-3 flex items-center justify-between rounded-b-2xl">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <MdMenu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">CITYCLEAN A-Dashboard</h1>
          <div className="w-10" />
        </div>

        <header className="flex items-center justify-between mb-6 ">
          <div>
            <h1 className="md:text-xl lg:text-2xl text-sm font-bold">
              User Management
            </h1>
            <p className="text-gray-500 text-sm">
              Monitor city-wide waste management operations and analytics
            </p>
          </div>
        </header>

        <hr className="border-t border-gray-300 my-4" />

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

        {/* Search and Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 ">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="lg:w-full md:w-full w-13 pl-10 pr-3 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="hidden lg:flex md:flex px-3 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="All">All Roles</option>
            <option value="citizen">Citizen</option>
            <option value="collector">Collector</option>
            <option value="admin">Admin</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="hidden lg:flex md:flex px-3 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="bg-white shadow rounded divide-y p-2" ref={tableRef}>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-around px-4 py-3 gap-2 hover:bg-gray-50"
              >
                {/* Avatar + Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-xs">
                    {initials(user.role)}
                  </div>
                  <div>
                    <div className="font-semibold">
                      {user.address || user.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {user.email || "No email"}
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  {/* Role */}
                  <div
                    className={`px-2 py-0.5 rounded-full text-xs font-medium text-center ${
                      user.role === "admin"
                        ? "bg-blue-100 text-blue-700"
                        : user.role === "collector"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {user.role}
                  </div>

                  {/* Status */}
                  <div
                    className={`text-sm font-medium rounded-full px-3 py-1 text-center ${
                      user.email_verified_at
                        ? "text-green-600 bg-green-50"
                        : "text-red-600 bg-red-50"
                    }`}
                  >
                    {user.email_verified_at ? "Active" : "Inactive"}
                  </div>

                  {/* Account Condition */}
                  <div
                    className={`text-sm font-medium rounded-full px-3 py-1 text-center ${
                      !user.status
                        ? "text-green-600 bg-green-50"
                        : "text-red-600 bg-red-50"
                    }`}
                  >
                    {user.status ? "Banned" : "Current"}
                  </div>
                </div>
                <div className="flex flex-row items-center gap-2">
                  {/* Contact */}
                  <div className="text-xs text-gray-500">
                    {user.phone || "N/A"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {user.city || "N/A"}
                  </div>
                  <Button variant="outline" size="sm">
                    <FaEdit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => {
                      deleteUser(user.id);
                    }}
                  >
                    <FaTrash className="h-4 w-4" />
                  </Button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2"></div>
              </div>
            ))
          ) : (
            <div className="p-4 text-gray-500 text-sm text-center">
              No users found.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-4">
          <div className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </Button>
          </div>
        </div>

        {/* Export to Excel */}
        <DownloadTableExcel
          filename="EcoWasteData"
          sheet="WasteStats"
          currentTableRef={tableRef.current}
        >
          <button className="mt-4 w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Export to Excel
          </button>
        </DownloadTableExcel>
      </main>
    </div>
  );
}
