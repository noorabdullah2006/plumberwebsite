import React from "react";
import { Phone, Calendar, ArrowRight, ShieldCheck, Flame, Star, Award, CheckCircle, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-16 md:py-24">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(249,115,22,0.15),rgba(255,255,255,0))]" />
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-orange-600 rounded-full blur-[120px] opacity-15 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-blue-600 rounded-full blur-[120px] opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and Context */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-3.5 py-1.5 text-xs text-orange-500 font-bold tracking-wider uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              Sydney Emergency Response Team
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Fast, Reliable Plumbing{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 block sm:inline">
                When You Need It Most
              </span>
            </h1>
            
            <p className="text-slate-300 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
              24/7 emergency plumbing services across Sydney. We are licensed, fully insured, and offer upfront pricing so there are never any surprises.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="tel:0488842112"
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-extrabold text-lg uppercase tracking-wide px-8 py-4 rounded-lg shadow-xl hover:shadow-orange-600/35 transition-all duration-300 transform hover:-translate-y-0.5 border border-red-500/25"
              >
                <Phone className="w-5 h-5 fill-white animate-pulse" />
                Call 0488 842 112
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-100 font-bold text-lg px-8 py-4 rounded-lg border border-slate-800 transition duration-300 hover:text-white"
              >
                <Calendar className="w-5 h-5 text-orange-500" />
                Get a Free Quote
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Quick trust assurances */}
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider !mt-4 flex flex-wrap gap-x-4 gap-y-2">
              <span>✓ $0 Call-out Fee With Repair</span>
              <span>✓ Senior & Pensioner Discounts</span>
              <span>✓ Workmanship Fully Guaranteed</span>
            </p>
          </div>

          {/* Right Column: Hero High Conversion Box (Plumber Status Card) */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative">
              <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 bg-orange-600 font-extrabold text-white text-xs uppercase px-3 py-1.5 rounded-full shadow-lg border border-orange-500">
                Active Duty
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-bounce" />
                Current Dispatch Status
              </h3>

              <div className="space-y-4">
                {/* Status Indicator */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Service Status</p>
                    <p className="text-green-500 font-bold text-sm flex items-center gap-1.5 mt-0.5">
                      <span className="h-2 w-2 rounded-full bg-green-500 block"></span>
                      Open & Operational 24/7
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Wait Time</p>
                    <p className="text-white font-bold text-sm">&lt; 45 Mins</p>
                  </div>
                </div>

                {/* Dispatch metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                    <p className="text-slate-500 text-2xs uppercase font-bold">Crews in Area</p>
                    <p className="text-slate-200 font-bold text-sm mt-0.5">7 On-Call</p>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                    <p className="text-slate-500 text-2xs uppercase font-bold">Today's Jobs</p>
                    <p className="text-slate-200 font-bold text-sm mt-0.5">24 Finished</p>
                  </div>
                </div>

                {/* Quick contact form preview trigger */}
                <div className="border-t border-slate-800/80 pt-4 mt-2">
                  <p className="text-slate-400 text-xs mb-3 italic">
                    "Sydney's premium plumbing team. Fast response, neat jobs, clean wrap-up."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex text-amber-500 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-slate-350 text-xs font-bold">4.9/5 (480+ Reviews)</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="block text-center w-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg border border-slate-700 transition"
                >
                  Book Instant Dispatch Online
                </a>
              </div>
            </div>
          </div>
          
        </div>

        {/* Row of Trust Badges below Hero */}
        <div className="mt-16 md:mt-20 border-t border-slate-800/80 pt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="flex flex-col items-center p-3 rounded-xl hover:bg-slate-900/40 transition duration-300">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-full text-orange-500 mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">Licensed & Insured</h4>
              <p className="text-slate-400 text-xs mt-1">100% compliant & certified service</p>
            </div>

            <div className="flex flex-col items-center p-3 rounded-xl hover:bg-slate-900/40 transition duration-300">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-full text-orange-500 mb-3">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="text-base font-bold text-white">24/7 Emergency Service</h4>
              <p className="text-slate-400 text-xs mt-1">We never sleep - dispatch anytime</p>
            </div>

            <div className="flex flex-col items-center p-3 rounded-xl hover:bg-slate-900/40 transition duration-300">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-full text-orange-500 mb-3">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">Upfront Pricing</h4>
              <p className="text-slate-400 text-xs mt-1">Fixed pricing - no hidden charges</p>
            </div>

            <div className="flex flex-col items-center p-3 rounded-xl hover:bg-slate-900/45 transition duration-300">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-full text-orange-500 mb-3">
                <div className="flex gap-0.5">
                  <Star className="w-6 h-6 fill-orange-500" />
                </div>
              </div>
              <h4 className="text-base font-bold text-white">5-Star Rated</h4>
              <p className="text-slate-400 text-xs mt-1">Highly rated by Sydney locals</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
