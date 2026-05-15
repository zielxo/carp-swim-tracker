"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const AnglerMap = dynamic(() => import("@/components/Map"), { 
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-slate-100 animate-pulse flex items-center justify-center">Loading Satellite Feed...</div>
});

export default function MapTestPage() {
  const [coords, setCoords] = useState({ lat: 29.9847, lng: -97.8774 });

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-slate-900">Spot Mapping System</h1>
      
      <div className="grid gap-4 mb-8">
        <div className="flex gap-4">
          <input 
            type="number" 
            placeholder="Latitude" 
            className="border p-2 rounded w-full"
            onChange={(e) => setCoords(prev => ({ ...prev, lat: parseFloat(e.target.value) }))}
          />
          <input 
            type="number" 
            placeholder="Longitude" 
            className="border p-2 rounded w-full"
            onChange={(e) => setCoords(prev => ({ ...prev, lng: parseFloat(e.target.value) }))}
          />
        </div>
        <p className="text-sm text-slate-500">
          Enter coordinates to "Fly" to a new lake or swim.
        </p>
      </div>

      <AnglerMap lat={coords.lat} lng={coords.lng} />
    </main>
  );
}npm