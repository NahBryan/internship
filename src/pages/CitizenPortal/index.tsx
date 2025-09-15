// src/pages/CitizenPortal.tsx
import Header from "@/components/header";
import React, { useEffect, useState } from "react";
import {
  MdHome,
  MdCalendarMonth,
  MdMail,
  MdAdd,
  MdOutlineEnergySavingsLeaf,
  MdRecycling,
  MdOutlineReportProblem,
  MdMenu,
  MdLocationCity,
  MdReportProblem,
} from "react-icons/md";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import apiClient from "@/components/utils/apiclient";
import EnhancedTaskList from "./Map";
import { FaSearchLocation } from "react-icons/fa";

export default function CitizenPortal() {
  const { toast } = useToast();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [locations, setLocations] = useState<string[]>([]);
  const [discountMessage, setDiscountMessage] = useState(
    "Discount Not Available"
  );

  const [formData, setFormData] = useState({
    coordinates: null as { lat: number; lng: number } | null,
    location: "",
    wasteType: "",
    quantity_kg: 0,
  });

  // Fetch locations & discount
  useEffect(() => {
    async function fetchLocations() {
      setLoading(true);
      try {
        const response = await apiClient.get("/locations");
        if (response?.data?.data) setLocations(response.data.data);
      } catch (err) {
        console.error("Failed to fetch locations:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchLocations();

    // Example static discount message
    setDiscountMessage("You have earned a 10% discount for recycling!");
  }, []);

  // Submit collection signal
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.coordinates) {
      toast({
        title: "Error",
        description: "Please select a location before submitting.",
        variant: "destructive",
      });
      return;
    }
    try {
      await apiClient.post("/citizen/report", {
        address: formData.location,
        latitude: formData.coordinates.lat,
        longitude: formData.coordinates.lng,
        waste_type: formData.wasteType,
        quantity_kg: formData.quantity_kg,
      });
      toast({
        title: "Success",
        variant: "success",
        description: `A Collection at ${formData.location} was signaled successfully.`,
      });
      setIsDialogOpen(false);
    } catch (err: any) {
      if (err.request?.status === 500) {
        toast({
          title: "Error Occurred",
          description: `A problem occurred while signaling collection.`,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error Occurred",
          description: err.response?.data?.message || "Submission failed.",
          variant: "warning",
        });
      }
      console.error("Submission error:", err);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      coordinates: null,
      location: "",
      wasteType: "",
      quantity_kg: 0,
    });
  };

  const navItems = [
    { icon: MdHome, label: "Home", href: "", focus: true },
    { icon: MdCalendarMonth, label: "Schedule", href: "/citizenschedule" },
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
    { icon: MdRecycling, label: "Recycling Info", href: "#" },
    { icon: MdMail, label: "Contact", href: "#" },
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

      <main className="flex-1 lg:p-6 md:p-6 flex flex-col">
        {/* Loader */}
        {loading ? (
          <div className="min-h-screen flex items-center justify-center w-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading...</p>
            </div>
          </div>
        ) : (
          <>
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

            <header className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold">Citizen Portal</h1>
                <p className="text-gray-500">
                  Manage your waste collection and report issues
                </p>
              </div>

              <button
                className="px-4 py-2 flex items-center gap-1 border border-gray-200 bg-white text-black rounded hover:bg-gray-300"
                onClick={() => setIsDialogOpen(true)}
              >
                <MdAdd /> Report Issue
              </button>

              {/* Signal Collection Dialog */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-md sm:max-w-sm">
                  <DialogHeader>
                    <DialogTitle>Signal A Collection</DialogTitle>
                    <DialogDescription>
                      Fill in the details to signal your collection.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="location">Location Name</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        placeholder="Enter location name"
                        type="text"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="quantity">Quantity (kg)</Label>
                      <Input
                        id="quantity"
                        type="number"
                        value={formData.quantity_kg}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            quantity_kg: Number(e.target.value),
                          })
                        }
                        placeholder="Enter quantity"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="type">Type</Label>
                      <Select
                        value={formData.wasteType}
                        onValueChange={(value: string) =>
                          setFormData({ ...formData, wasteType: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="recyclable">Recyclable</SelectItem>
                          <SelectItem value="organic">Organic</SelectItem>
                          <SelectItem value="mixed">Mixed</SelectItem>
                          <SelectItem value="glass">Glass</SelectItem>
                          <SelectItem value="metal">Metal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      type="button"
                      className="px-4 py-2 flex items-center gap-1 border border-gray-200 bg-white text-black rounded hover:bg-gray-300"
                      onClick={() => setIsMapOpen(true)}
                    >
                      <MdLocationCity /> Use Map
                    </Button>

                    <div className="flex space-x-2 pt-4">
                      <Button type="submit" className="flex-1 bg-green-400">
                        Signal
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={resetForm}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>

              {/* Map Picker Dialog */}
              <Dialog open={isMapOpen} onOpenChange={setIsMapOpen}>
                <DialogContent className="max-w-lg sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Pick Location on Map</DialogTitle>
                    <DialogDescription>
                      Select the exact location for your collection.
                    </DialogDescription>
                  </DialogHeader>

                  <EnhancedTaskList
                    initialCoordinates={formData.coordinates}
                    onSelect={(loc) => {
                      setFormData({
                        ...formData,
                        coordinates: { lat: loc.lat, lng: loc.lng },
                        location: loc.address || formData.location,
                      });
                      setIsMapOpen(false);
                    }}
                    autoClose={() => setIsMapOpen(false)}
                  />
                </DialogContent>
              </Dialog>
            </header>

            {/* Cards Grid */}
            <hr className="border-t border-gray-300 my-4" />
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded shadow flex flex-col items-center text-center">
                <MdReportProblem className="text-4xl mb-2 w-13 h-13 text-orange-400" />
                <h3 className="font-semibold mb-1">Report Issue</h3>
                <p className="text-sm text-gray-500">
                  Submit a waste management issue
                </p>
              </div>
              <div className="bg-white p-4 rounded shadow flex flex-col items-center text-center">
                <MdCalendarMonth className="text-4xl mb-2 w-13 h-13 text-orange-400" />
                <h3 className="font-semibold mb-1 ">View Schedule</h3>
                <p className="text-sm text-gray-500">
                  Check collection timetable
                </p>
              </div>
              <div className="bg-white p-4 rounded shadow flex flex-col items-center text-center">
                <MdRecycling className="text-4xl mb-2 w-13 h-13 text-green-400" />
                <h3 className="font-semibold mb-1">Recycling Guide</h3>
                <p className="text-sm text-gray-500">
                  Learn recycling best practices
                </p>
              </div>
              <div className="bg-white p-4 rounded shadow flex flex-col items-center text-center">
                <MdOutlineEnergySavingsLeaf className="text-4xl mb-2 w-13 h-13 text-green-400" />
                <h3 className="font-semibold mb-1">My Discount</h3>
                <p className="text-sm text-gray-500 ">
                  View environmental contribution
                </p>
                <p className="text-sm text-gray-500 ">{discountMessage}</p>
              </div>
            </section>

            {/* Next Collection */}
            <section className="bg-white p-4 rounded shadow flex flex-col gap-4">
              <h2 className="text-lg font-semibold">Next Collection</h2>
              <p className="text-sm text-gray-500">
                Your upcoming waste collection schedule
              </p>

              <div className="flex items-center justify-between p-2 border rounded">
                <MdAdd className="text-green-600" />
                <div>
                  <h4 className="font-semibold">Organic Waste</h4>
                  <p className="text-sm text-gray-500">
                    2025-10-24 · 7:30 AM - 9:30 AM
                  </p>
                </div>
                <span className="text-xs text-green-600 font-semibold">
                  Upcoming
                </span>
              </div>

              <div className="flex items-center justify-between p-2 border rounded">
                <MdAdd className="text-orange-600" />
                <div>
                  <h4 className="font-semibold">Bulk Items</h4>
                  <p className="text-sm text-gray-500">
                    2025-10-30 · 9:00 AM - 12:00 PM
                  </p>
                </div>
                <span className="text-xs text-orange-600 font-semibold">
                  Upcoming
                </span>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
