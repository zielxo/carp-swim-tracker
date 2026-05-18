"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const AnglerMap = dynamic(() => import("@/components/Map"), { 
  ssr: false,
  loading: () => (
    <div className="h-[60vh] w-full bg-slate-900 animate-pulse flex flex-col items-center justify-center text-slate-400 gap-2 rounded-2xl">
      <div className="text-xl animate-bounce">🎣</div>
      <div className="text-sm font-medium tracking-wide">Syncing Satellite Feed...</div>
    </div>
  )
});

export default function MapTestPage() {
  const [coords, setCoords] = useState({ lat: 29.9847, lng: -97.8774 });

  const handleLocationChangeFromMap = (lat: number, lng: number) => {
    // State sync while dragging map
    setCoords({ lat, lng });
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        alert("Unable to retrieve your location. Check your phone's privacy permissions!");
      }
    );
  };

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col justify-between text-white">
      {/*Header*/}
      <header className="p-4 border-b border-slate-900 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <h1 className="text-xl font-black tracking-tight text-slate-100 flex items-center gap-2">
          Spot Mapper <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-bold">v1.1</span>
        </h1>
      </header>
      
      {/*Map Segment*/}
      <div className="flex-1 p-3 flex flex-col justify-center">
        <AnglerMap 
          lat={coords.lat} 
          lng={coords.lng} 
          onLocationChange={handleLocationChangeFromMap} 
        />
      </div>

      {/*MOBILE CONTROL HUD*/}
      <section className="bg-slate-900 border-t border-slate-800 p-5 rounded-t-3xl shadow-2xl flex flex-col gap-4">
        
        {/*GPS Quick Sync Button*/}
        <button
          onClick={useCurrentLocation}
          className="w-full bg-amber-500 text-slate-950 p-4 rounded-xl font-extrabold text-sm tracking-wide hover:bg-amber-400 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10"
        >
          Snap Map to My Current Location
        </button>

        <div className="text-center text-xs text-slate-500 font-medium my-1">
          — OR MANUAL ENTRY —
        </div>

        {/*Manual Input*/}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Latitude</label>
            <input 
              type="number" 
              step="any"
              value={coords.lat || ""}
              className="bg-slate-950 border border-slate-800 p-3 rounded-xl w-full text-sm font-mono focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none text-slate-200"
              onChange={(e) => setCoords(prev => ({ ...prev, lat: parseFloat(e.target.value) || 0 }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Longitude</label>
            <input 
              type="number" 
              step="any"
              value={coords.lng || ""}
              className="bg-slate-950 border border-slate-800 p-3 rounded-xl w-full text-sm font-mono focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none text-slate-200"
              onChange={(e) => setCoords(prev => ({ ...prev, lng: parseFloat(e.target.value) || 0 }))}
            />
          </div>
        </div>
      </section>
    </main>
  );
}