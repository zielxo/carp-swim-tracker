"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState } from "react";

const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Structured data that component will receive from parent container
// onLocationChange: notifies parent page when map coordinates change
interface MobileMapProps {
  lat: number;
  lng: number;
  onLocationChange: (lat: number, lng: number) => void;
}

// Functional event listener within map engine
// Tracks movement of the map and extracts the coordinates to be send back to the parent map state to synchronize screen
function MapMovementListener({ onCenterChange }: { onCenterChange: (lat: number, lng: number) => void }) {
  const map = useMapEvents({
    move() {
      const center = map.getCenter();
      onCenterChange(center.lat, center.lng);
    },
  });
  return null;
}

// Map zoom for manually entered coordinates
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function AnglerMap({ lat, lng, onLocationChange }: MobileMapProps) {
  // Tracks current map center based on user movements
  const [mapCenter, setMapCenter] = useState<[number, number]>([lat, lng]);

  // Ensures unification between local and parent container's global cariable when the center of the map is moved.
  const handleCenterChange = (newLat: number, newLng: number) => {
    setMapCenter([newLat, newLng]); // Local HUD update
    onLocationChange(newLat, newLng); // Pass to parent container
  };

  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-slate-800 z-10">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000] pointer-events-none flex items-center justify-center">

        <div className="w-8 h-[2px] bg-amber-400 absolute"></div>
        <div className="h-8 w-[2px] bg-amber-400 absolute"></div>

        <div className="w-3 h-3 bg-amber-500 rounded-full border-2 border-slate-950 animate-ping absolute opacity-75"></div>
        <div className="w-2 h-2 bg-amber-400 rounded-full border border-slate-950 absolute"></div>
      </div>

      {/*MAP ENGINE */}
      <MapContainer
        center={[lat, lng]}
        zoom={18}
        zoomControl={false} // Disable default top-left buttons to clean up mobile screen
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        
        <ChangeView center={[lat, lng]} />
        <MapMovementListener onCenterChange={handleCenterChange} />
      </MapContainer>

      {/*MOBILE INFO OVERLAY*/}
      <div className="absolute top-3 left-3 right-3 z-[1000] bg-slate-950/80 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 flex justify-between shadow-lg">
        <div><span className="text-amber-400 font-bold">LAT:</span> {mapCenter[0].toFixed(6)}</div>
        <div><span className="text-amber-400 font-bold">LNG:</span> {mapCenter[1].toFixed(6)}</div>
      </div>
    </div>
  );
}