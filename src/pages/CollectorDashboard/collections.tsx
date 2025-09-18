// src/pages/CollectorCollections.tsx
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import apiClient from "@/components/utils/apiclient";
import Header from "@/components/header";
import {
  MdAirportShuttle,
  MdAssignment,
  MdCheck,
  MdGridView,
  MdLibraryAdd,
  MdLibraryBooks,
  MdMenu,
  MdSchedule,
} from "react-icons/md";
import { toast } from "@/hooks/use-toast";

// Fix Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Schedule {
  id: number;
  citizen_id: number;
  address: string;
  waste_type: "organic" | "recyclable" | "mixed";
  status: "unassigned" | "active" | "collected";
  quantity_kg: number;
  amount_due: number;
  latitude: string;
  longitude: string;
  created_at: string;
  updated_at: string;
}

const CollectorCollections: React.FC = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  // Modal state
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(
    null
  );
  const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "/collectordashboard" },
    {
      icon: MdLibraryBooks,
      label: "My Collections",
      href: "/collectorcollections",
      focus: true,
    },
    { icon: MdLibraryAdd, label: "City Collections", href: "/collectorcitycollections" },
    { icon: MdAirportShuttle, label: "Vehicle Status", href: "#" },
    { icon: MdAssignment, label: "Reports", href: "#" },
  ];

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await apiClient.get(
          `/collector/assigned?page=${currentPage}`
        );
        setSchedules(response.data.data || []);
        setTotalPages(response?.data?.last_page || 1);
      } catch (error) {
        console.log("collection error", error);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [currentPage]);

  const assign = async (id: number) => {
    try {
      await apiClient.post(`/collector/collected/${id}`);
      setSchedules((prev) =>
        prev.map((sch) =>
          sch.id === id ? { ...sch, status: "collected" } : sch
        )
      );
      toast({
        title: "Assigned Successfully",
        variant: "success",
        description: "Successfully Signaled Task As Completed.",
      });
    } catch (err) {
      console.error("Error assigning collection", err);
      toast({
        title: "Error Occured",
        variant: "destructive",
        description: "Encountered an Error Trying Assign Task.",
      });
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );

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
      <main className="flex-1 lg:p-6 flex flex-col">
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
            <h2 className="text-2xl font-bold p-2">Collection Dashboard</h2>
            <p className="text-gray-500 mb-6">
              Manage your daily collection tasks and track performance
            </p>
          </div>
        </header>

        <hr className="border-t border-gray-300" />

          <h2 className="text-xl font-semibold mb-4 p-2">Collector Collections</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 bg-white shadow rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Address
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Quantity
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Waste Type
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Status
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Amount
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Location
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {schedules.map((sch) => (
                  <tr key={sch.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-2 text-sm">{sch.address}</td>
                    <td className="px-4 py-2 text-sm">{sch.quantity_kg} kg</td>
                    <td className="px-4 py-2 capitalize text-sm">{sch.waste_type}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`w-15 flex gap-1 justify-center items-center p-1 rounded-full text-sm font-medium ${
                          sch.status === "collected"
                            ? "bg-green-100 text-green-700"
                            : sch.status === "unassigned"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {sch.status === "collected" ? <MdCheck/> : <MdSchedule/>}{sch.status}
                      </span>
                    </td>
                    <td className="p-2 text-sm">{sch.amount_due} <span className="hidden lg:inline">FCFA</span></td>
                    <td className="p-2 text-sm">
                      <button
                        className="text-blue-600 underline text-sm"
                        onClick={() => setSelectedSchedule(sch)}
                      >
                        Show Map
                      </button>
                    </td>
                    <td className="p-3 text-sm">
                      {sch.status !== "collected" ?
                      <Button
                        className="text-black-50 rounded-full bg-yellow-500 hover:bg-yellow-700 text-sm"
                        size="sm"
                        onClick={() => assign(sch.id)}
                      > Mark as collected </Button> :
                      <span className="flex gap-1 justify-center items-center py-2 rounded-full text-sm font-medium bg-green-100 text-green-700">
                        <MdCheck/> Collected
                      </span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
      </main>

      {/* Modal for Map */}
      {selectedSchedule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-2xl p-4 relative">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
              onClick={() => setSelectedSchedule(null)}
            >
              ✕
            </button>
            <h3 className="text-lg font-semibold mb-2">
              Location for {selectedSchedule.address}
            </h3>
            <div className="h-96 w-full rounded overflow-hidden">
              <MapContainer
                center={[
                  parseFloat(selectedSchedule.latitude),
                  parseFloat(selectedSchedule.longitude),
                ]}
                zoom={14}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker
                  position={[
                    parseFloat(selectedSchedule.latitude),
                    parseFloat(selectedSchedule.longitude),
                  ]}
                />
              </MapContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectorCollections;
