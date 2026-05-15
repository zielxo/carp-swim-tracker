"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 18);
  }, [center, map]);
  return null;
}

export default function AnglerMap({ lat, lng }: { lat: number; lng: number }) {
  const position: [number, number] = [lat, lng];

  return (
    <div className="h-[500px] w-full rounded-lg overflow-hidden border-2 border-slate-800 shadow-xl">
      <MapContainer
        center={position}
        zoom={18}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        {/*Satellite Layer*/}
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        
        <ChangeView center={position} />
        
        <Marker position={position} icon={icon}>
          <Popup>
            This is your selected Swim! <br /> Start placing your spots.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}