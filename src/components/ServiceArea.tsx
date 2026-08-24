"use client";

import React, { useState } from "react";
import { MapPin, Navigation, Compass, Map, Shield } from "lucide-react";

interface Suburb {
  name: string;
  region: string;
}

export default function ServiceArea() {
  const [activeRegion, setActiveRegion] = useState<string>("All");

  const regions = [
    "All",
    "CBD & South",
    "Eastern Suburbs",
    "Inner West",
    "North Shore & Beaches",
    "Western Sydney",
  ];

  const suburbs: Suburb[] = [
    { name: "Sydney CBD", region: "CBD & South" },
    { name: "Mascot", region: "CBD & South" },
    { name: "Hurstville", region: "CBD & South" },
    { name: "Cronulla", region: "CBD & South" },
    { name: "Surry Hills", region: "CBD & South" },
    
    { name: "Bondi", region: "Eastern Suburbs" },
    { name: "Randwick", region: "Eastern Suburbs" },
    { name: "Coogee", region: "Eastern Suburbs" },
    { name: "Double Bay", region: "Eastern Suburbs" },
    { name: "Vaucluse", region: "Eastern Suburbs" },

    { name: "Newtown", region: "Inner West" },
    { name: "Marrickville", region: "Inner West" },
    { name: "Balmain", region: "Inner West" },
    { name: "Strathfield", region: "Inner West" },
    { name: "Burwood", region: "Inner West" },

    { name: "Chatswood", region: "North Shore & Beaches" },
    { name: "Ryde", region: "North Shore & Beaches" },
    { name: "Manly", region: "North Shore & Beaches" },
    { name: "Mosman", region: "North Shore & Beaches" },
    { name: "Hornsbyl", region: "North Shore & Beaches" },

    { name: "Parramatta", region: "Western Sydney" },
    { name: "Blacktown", region: "Western Sydney" },
    { name: "Penrith", region: "Western Sydney" },
    { name: "Liverpool", region: "Western Sydney" },
    { name: "Castle Hill", region: "Western Sydney" },
  ];

  const filteredSuburbs =
    activeRegion === "All"
      ? suburbs
      : suburbs.filter((sub) => sub.region === activeRegion);

  return (
    <section id="service-area" className="py-20 bg-slate-900 text-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Map Graphic Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 bg-slate-805 border border-slate-800 rounded-full px-3 py-1 text-xs text-orange-400 font-bold uppercase">
              <Compass className="w-3.5 h-3.5" />
              Sydney Coverage Zone
            </div>
            
            <h3 className="text-3xl font-extrabold tracking-tight">
              Rapid Response Fleet Active In Your Suburb
            </h3>
            
            <p className="text-slate-350 text-sm leading-relaxed">
              We operate multiple fully-equipped dispatch vehicles staged at key intersection points across Greater Sydney. Click on your region to view highlighted service spots.
            </p>

            <div className="border border-slate-800 bg-slate-950 p-6 rounded-2xl relative overflow-hidden shadow-2xl h-[300px] flex items-center justify-center">
              {/* Grid backdrop */}
              <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              {/* Radar waves */}
              <div className="absolute w-[220px] h-[220px] border border-orange-500/20 rounded-full animate-ping opacity-30" />
              <div className="absolute w-[140px] h-[140px] border border-orange-500/30 rounded-full animate-pulse" />
              <div className="absolute w-[90px] h-[90px] border border-orange-500/40 rounded-full" />

              {/* Pulsing focal point */}
              <span className="relative flex h-6 w-6 z-10">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-orange-600 border-2 border-white items-center justify-center">
                  <Navigation className="w-2.5 h-2.5 text-white fill-white rotate-45" />
                </span>
              </span>

              {/* Staged vehicles */}
              <div className="absolute top-[20%] left-[25%] flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-[10px] py-1 px-2.5 rounded-full shadow font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 block animate-pulse"></span>
                Truck #3 (North)
              </div>
              <div className="absolute bottom-[35%] right-[20%] flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-[10px] py-1 px-2.5 rounded-full shadow font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 block animate-pulse"></span>
                Truck #7 (East)
              </div>
              <div className="absolute bottom-[20%] left-[20%] flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-[10px] py-1 px-2.5 rounded-full shadow font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 block animate-pulse"></span>
                Truck #1 (West)
              </div>

              {/* Central text annotation */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 text-slate-350 text-[11px] font-bold bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800">
                <Shield className="w-3.5 h-3.5 text-orange-500" />
                Live Dispatch Map
              </div>
            </div>
            
            <p className="text-slate-500 text-xs italic">
              * Don't see your suburb above? If you reside in Greater Sydney, chances are we have you covered. Call to verify.
            </p>
          </div>

          {/* Right Side: Tabbed Suburb Tag List */}
          <div className="lg:col-span-7 space-y-6">
            {/* Region Tabs */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-800">
              {regions.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setActiveRegion(region)}
                  className={`py-1.5 px-3.5 rounded-md text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                    activeRegion === region
                      ? "bg-orange-600 text-white shadow-lg shadow-orange-600/10 border border-orange-500"
                      : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-750"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* Suburbs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredSuburbs.map((sub, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-850 hover:border-orange-555 hover:bg-slate-900 p-3 rounded-lg flex items-center gap-2 group transition duration-150"
                >
                  <MapPin className="w-4 h-4 text-orange-550 group-hover:scale-110 duration-200" />
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-100 group-hover:text-white leading-tight">
                      {sub.name}
                    </p>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">
                      {sub.region}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
