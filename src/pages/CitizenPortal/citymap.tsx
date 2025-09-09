import Header from "@/components/header";
import React, { useEffect, useState } from "react";
import { MdHome, MdRecycling, MdMenu, MdCalendarMonth, MdMail, MdOutlineReportProblem } from "react-icons/md";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { FaSearchLocation } from "react-icons/fa";
import apiClient from "@/components/utils/apiclient";

// Marker icons
const collectedIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const assignedIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const unassignedIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function CitizenCityMap() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); 
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch collection data
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await apiClient.get("/citizen/reports");
        setCollections(response.data || []);
      } catch (error) {
        console.error("Error fetching collections:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Safe default center
  const defaultCenter: [number, number] = collections.length
    ? [parseFloat(collections[0].latitude), parseFloat(collections[0].longitude)]
    : [3.848, 11.502]; // fallback to Douala center

  // Choose icon by status
  const getIcon = (status: string) => {
    if (status === "collected") return collectedIcon;
    if (status === "assigned") return assignedIcon;
    return unassignedIcon;
  };

  const navItems = [
    { icon: MdHome, label: "Dashboard", href: "/citizenportal" },
    { icon: MdCalendarMonth, label: "Schedule", href: "/citizenschedule"},
    { icon: MdOutlineReportProblem, label: "Report Issue", href: "/citizenissue"},
    { icon: FaSearchLocation, label: "Map - MyCollection", href: "", focus : true},
    { icon: MdRecycling, label: "Recycling Info", href: "" },
    { icon: MdMail, label: "Contact", href: "#" },
  ];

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

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Mobile Header */}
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
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Citizen Portal</h1>
            <p className="text-gray-500">Manage your waste collection and report issues</p>
          </div>
          <button className="flex items-center gap-1 px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">
            + Report Issue
          </button>
        </header>

        <hr className="border-t border-gray-300 my-4" />

        {/* Map */}
        <div className="h-screen w-full relative">
          <MapContainer center={defaultCenter} zoom={12} style={{ height: "100%", width: "100%" }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            {/* Legend */}
            <div className="absolute top-4 right-4 bg-white p-2 rounded shadow z-50 text-sm">
              <p><span className="text-green-600 font-bold">●</span> Collected</p>
              <p><span className="text-blue-600 font-bold">●</span> Assigned</p>
              <p><span className="text-red-600 font-bold">●</span> Unassigned</p>
            </div>

            {/* Markers */}
            {collections.map((col) => (
              <Marker
                key={col.id}
                position={[parseFloat(col.latitude), parseFloat(col.longitude)]}
                icon={getIcon(col.status)}
              >
                <Popup>
                  <div className="text-sm">
                    <p><strong>Address:</strong> {col.address}</p>
                    <p><strong>Waste Type:</strong> {col.waste_type}</p>
                    <p><strong>Quantity:</strong> {col.quantity_kg} kg</p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span
                        className={`${
                          col.status === "collected"
                            ? "text-green-600"
                            : col.status === "assigned"
                            ? "text-blue-600"
                            : "text-red-600"
                        }`}
                      >
                        {col.status}
                      </span>
                    </p>
                    <p><strong>Amount Due:</strong> {col.amount_due} CFA</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </main>
    </div>
  );
}
