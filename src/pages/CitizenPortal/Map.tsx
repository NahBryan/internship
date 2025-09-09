// src/components/EnhancedTaskList.tsx
import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Location {
  lat: number;
  lng: number;
  address?: string;
}

interface EnhancedTaskListProps {
  initialCoordinates?: { lat: number; lng: number } | null;
  onSelect: (loc: Location) => void;
  autoClose?: () => void;
}

// Component that centers map on user's location
const UseGeolocation = ({ setMarker }: { setMarker: (loc: { lat: number; lng: number }) => void }) => {
  const map = useMap();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        map.setView(loc, 15);
        setMarker(loc);
      });
    }
  }, [map, setMarker]);

  return null;
};

const LocationPicker = ({
  initialPosition,
  onSelect,
  autoClose,
}: {
  initialPosition?: { lat: number; lng: number } | null;
  onSelect: (loc: Location) => void;
  autoClose?: () => void;
}) => {
  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(initialPosition || null);

  // Reverse geocoding
  const fetchAddress = async (lat: number, lng: number) => {
    try {
      const res = await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}`);
      const data = await res.json();
      return (
        data.features[0]?.properties?.name ||
        data.features[0]?.properties?.city ||
        data.features[0]?.properties?.street ||
        "Unknown location"
      );
    } catch {
      return "Unknown location";
    }
  };

  useMapEvents({
    click: async (e) => {
      const loc = { lat: e.latlng.lat, lng: e.latlng.lng };
      const address = await fetchAddress(loc.lat, loc.lng);
      setMarker(loc);
      onSelect({ ...loc, address });
      if (autoClose) autoClose();
    },
  });

  return marker ? (
    <Marker
      position={marker as LatLngExpression}
      draggable
      eventHandlers={{
        dragend: async (e) => {
          const latlng = (e.target as L.Marker).getLatLng();
          const loc = { lat: latlng.lat, lng: latlng.lng };
          const address = await fetchAddress(loc.lat, loc.lng);
          setMarker(loc);
          onSelect({ ...loc, address });
        },
      }}
    />
  ) : null;
};

const EnhancedTaskList = ({ initialCoordinates, onSelect, autoClose }: EnhancedTaskListProps) => {
  const [marker, setMarker] = useState(initialCoordinates || null);

  return (
    <div style={{ width: "100%", height: "500px" }}>
      <MapContainer
        center={marker || [3.95, 9.76]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <LocationPicker initialPosition={marker} onSelect={onSelect} autoClose={autoClose} />
        {!marker && <UseGeolocation setMarker={setMarker} />}
      </MapContainer>
    </div>
  );
};

export default EnhancedTaskList;
