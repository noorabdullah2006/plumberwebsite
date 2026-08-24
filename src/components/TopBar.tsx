import React from "react";
import { Phone, Clock, Shield } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-slate-900 border-b border-slate-800 text-slate-300 text-xs py-2 px-4 sticky top-0 z-50 transition-all duration-300 hidden md:block">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Left side: Message & trust banner */}
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium text-orange-500 animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            24/7 Emergency Service
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            Sydney Wide Response under 60-mins
          </span>
        </div>

        {/* Right side: Click to call & licensing info */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-slate-300 text-xs font-semibold">
            <Shield className="w-3.5 h-3.5 text-orange-500" />
            Lic No. 382910C (100% Fully Compliant)
          </div>
          <a
            href="tel:0488842112"
            className="flex items-center gap-1.5 text-white hover:text-orange-400 transition-colors duration-150 font-bold bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-sm border border-slate-700"
          >
            <Phone className="w-3 h-3 text-orange-500 fill-orange-500" />
            Emergency: 0488 842 112
          </a>
        </div>
      </div>
    </div>
  );
}
