import React from "react";
import { DollarSign, Percent, CheckSquare, Phone } from "lucide-react";

export default function PricingCallout() {
  const inclusions = [
    { title: "No Dispatch Surprises", desc: "You sign off on fixed, clear costs before any labor commences." },
    { title: "$0 Service Fee", desc: "No call-out fee charged when you complete any repair work done." },
    { title: "Seniors & Pensioners", desc: "10% discount on total bills for seniors card holders." },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-indigo-950 to-slate-950 text-white relative overflow-hidden">
      {/* Decorative pulse blur */}
      <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[150px] bg-orange-600 rounded-full blur-[120px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-slate-900/40 border border-slate-805/85 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-md">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side text info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                <DollarSign className="w-3.5 h-3.5" />
                Guaranteed Fair Rates
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Upfront Fixed Pricing — No Callout Surprises
              </h3>
              
              <p className="text-slate-300 text-base leading-relaxed">
                We believe in complete transparency. Our rates are calculated by industry-compliant scopes instead of open-ended hours, meaning you pay exactly what is quoted, no matter how long it takes.
              </p>

              {/* Grid of pricing assurances */}
              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {inclusions.map((item, idx) => (
                  <div key={idx} className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
                    <CheckSquare className="w-5 h-5 text-orange-500 mb-2" />
                    <h4 className="font-extrabold text-sm text-white">{item.title}</h4>
                    <p className="text-[11px] text-slate-450 mt-1 leading-snug font-medium">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side interactive CTA card */}
            <div className="lg:col-span-5 flex flex-col justify-center items-center text-center bg-slate-900 border border-slate-800/80 p-6 md:p-8 rounded-2xl">
              <span className="text-3xs uppercase font-extrabold text-slate-550 tracking-widest">Aussie Rapid Hotline</span>
              <p className="text-2xl font-black text-white mt-1">Get An Instant Quote</p>
              
              <p className="text-slate-400 text-xs mt-2 max-w-xs">
                Need high priority booking or have a emergency repair? Speak to a real local plumber in 30 seconds.
              </p>

              <div className="w-full space-y-3 mt-6">
                <a
                  href="tel:0488842112"
                  className="block w-full text-center bg-gradient-to-r from-orange-520 to-red-610 hover:from-orange-610 hover:to-red-700 text-white font-extrabold uppercase py-3.5 rounded-lg shadow-lg hover:shadow-orange-505/20 transition-all duration-300"
                >
                  Call Now: 0488 842 112
                </a>
                <a
                  href="#contact"
                  className="block w-full text-center bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-xs uppercase py-3 rounded-lg border border-slate-700 transition"
                >
                  Or Request Online Quote
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
