// src/components/maps/WasteHeatMap.tsx
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet.heat";
import Header from "@/components/header";
import { FaUsers, FaSyncAlt, FaDownload } from "react-icons/fa";
import { FiFileText } from "react-icons/fi";
import {
  MdMenu,
  MdGridView,
  MdOutlineAddLocation,
  MdOutlineAnalytics,
  MdOutlineSettings,
  MdViewAgenda,
} from "react-icons/md";
import apiClient from "@/components/utils/apiclient";
export default function AdminCityMap() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [heatmapPoints, setHeatmapPoints] = useState<
    [number, number, number?][]
  >([]);
  const [loading, setLoading] = useState(true);
  const HeatmapLayer = ({
    points,
  }: {
    points: [number, number, number?][];
  }) => {
    const map = useMap();

    useEffect(() => {
      if (!map || !points.length) return;

      const heatLayer = (L as unknown as { heatLayer: Function })
        .heatLayer(points, {
          radius: 25,
          blur: 20,
          maxZoom: 17,
        })
        .addTo(map);

      return () => {
        map.removeLayer(heatLayer);
      };
    }, [map, points]);

    return null;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiClient.get(
          "/analytics/heatmap"
        );

        // ✅ Use correct keys & convert to number
        const points = response.data
          .filter(
            (item: any) =>
              item.latitude &&
              item.longitude &&
              !isNaN(Number(item.latitude)) &&
              !isNaN(Number(item.longitude))
          )
          .map((item: any) => [
            Number(item.latitude),
            Number(item.longitude),
            item.intensity ?? 0.7, // use intensity if present, else default
          ]);

        // console.log("Heatmap points:", points);
        setHeatmapPoints(points);
      } catch (error) {
        console.error("Failed to fetch heatmap data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const navItems = [
    { icon: MdGridView, label: "Dashboard", href: "/admindashboard" },
    { icon: MdOutlineAnalytics, label: "Analytics", href: "/adminanalytics" },
    {
      icon: MdOutlineAddLocation,
      label: "City Map",
      href: "/adminmap",
      focus: true,
    },
    { icon: FaUsers, label: "User Management", href: "/adminmanagement" },
    {
      icon: MdViewAgenda,
      label: "Collections Management",
      href: "/admincollections",
    },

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
      <main className="flex-1 lg:p-6 md:p-6 flex flex-col">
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
        {/* Header */}
        <header className="p-3">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Administrative Dashboard
                </h1>
                <p className="text-gray-600 font-medium mt-1">
                  Monitor city-wide waste Collections through this heat map 
                </p>
              </div>
            </div>
          </div>
        </header>
        <hr className="border-t border-gray-300" />

        <div style={{ width: "100%", height: "100%", position: "relative", zIndex: 0 }}>
          <MapContainer
            center={[4.0511, 9.7085]}
            zoom={12}
            style={{ width: "100%", height: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            {!loading && heatmapPoints.length > 0 && (
              <HeatmapLayer points={heatmapPoints} />
            )}
          </MapContainer>
        </div>
      </main>
    </div>
  );
}
