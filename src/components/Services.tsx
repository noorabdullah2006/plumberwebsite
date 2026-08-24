"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Flame,
  Search,
  Bath,
  Wind,
  Wrench,
  X,
  Phone,
  CheckCircle,
  HelpCircle,
  FileText,
} from "lucide-react";

interface ServiceData {
  id: string;
  title: string;
  icon: React.ReactNode;
  shortDesc: string;
  fullDesc: string;
  bullets: string[];
  pricing: string;
  urgencyLevel: string;
}

export default function Services() {
  const [activeService, setActiveService] = useState<ServiceData | null>(null);

  const services: ServiceData[] = [
    {
      id: "emergency",
      title: "Emergency Plumbing",
      icon: <ShieldAlert className="w-10 h-10 text-red-500" />,
      shortDesc: "24/7 urgent repairs for burst pipes, flooding, sewer backups, and plumbing failures.",
      fullDesc:
        "Plumbing emergencies don't wait for business hours, and neither do we. Aussie Rapid Plumbing provides round-the-clock emergency support across Sydney. We dispatch licensed specialists equipped to handle high-risk situations instantly.",
      bullets: [
        "Burst pipes & water pipe repairs",
        "Sewer pipe back-ups & overflow fixes",
        "Leaking water main repair",
        "Major residential & commercial flooding containment",
      ],
      pricing: "Upfront quotes with fixed emergency rates.",
      urgencyLevel: "Immediate Dispatch (Under 60 Mins)",
    },
    {
      id: "drains",
      title: "Blocked Drains Clearing",
      icon: <Wrench className="w-10 h-10 text-orange-500" />,
      shortDesc: "CCTV line inspections, high-pressure water jetting, and permanent pipe rehabilitation.",
      fullDesc:
        "Using cutting-edge diagnostics, our team clears stubborn blockages and assesses the underlying health of your pipes. From tree roots to grease build-up, we restore full flow quickly without destructive excavations.",
      bullets: [
        "High-pressure hydrojet drain clearing",
        "CCTV pipe inspection & reporting",
        "Tree root extraction",
        "Pipe relining & structural patch repairs",
      ],
      pricing: "$0 Callout fee with hydro-jetting services.",
      urgencyLevel: "Same-Day Priority Booking",
    },
    {
      id: "hot-water",
      title: "Hot Water Systems",
      icon: <Flame className="w-10 h-10 text-orange-600" />,
      shortDesc: "Fast repairs, routine anode replacements, and code-compliant system upgrades.",
      fullDesc:
        "Cold showers are a thing of the past. We repair and install leading hot water system brands (Rheem, Rinnai, Dux, Vulcan) across gas, electric, heat pump, and solar configurations.",
      bullets: [
        "Same-day hot water emergency restoration",
        "New unit installs (Rheem, Rinnai, Dux, etc.)",
        "Thermostats & heating element replacements",
        "Tempering valves & pressure relief valve testing",
      ],
      pricing: "Complete upgrade quotes with energy rebates.",
      urgencyLevel: "Same-Day Emergency Priority",
    },
    {
      id: "leaks",
      title: "Leak Detection & Repair",
      icon: <Search className="w-10 h-10 text-blue-500" />,
      shortDesc: "Non-invasive electronic acoustic and thermal imaging inspections to pinpoint hidden leaks.",
      fullDesc:
        "A hidden leak can silently damage your foundation and spike water bills. We use advanced acoustic microphones, trace gas, and thermal imagery to locate leaks behind walls, under concrete, or underground without digging.",
      bullets: [
        "Non-destructive acoustic leak locator",
        "Thermal imaging camera surveys",
        "Tracer gas diagnostics",
        "Quick pipe section repairs & bypasses",
      ],
      pricing: "Acoustic detection from $180, fixed pricing.",
      urgencyLevel: "Prompt dispatch, highly recommended",
    },
    {
      id: "bathroom",
      title: "Bathroom Renovations",
      icon: <Bath className="w-10 h-10 text-cyan-600" />,
      shortDesc: "Full layout upgrades, designer fixture installations, and compliant drainage plumbing.",
      fullDesc:
        "Upgrade your bathroom's style and efficiency. Aussie Rapid coordinates beautiful layouts, compliant drain elevations, and premium visual taps, shower assemblies, washing machines, and basins to your specifications.",
      bullets: [
        "Taps, mixers & vanity fitouts",
        "Custom wall & floor drainage relocations",
        "Under-floor plumbing rough-ins",
        "Waterproofing certification & backflow testing",
      ],
      pricing: "Free on-site consultation & written quotes.",
      urgencyLevel: "Bookings available 2-3 weeks out",
    },
    {
      id: "gas",
      title: "Licensed Gas Fitting",
      icon: <Wind className="w-10 h-10 text-emerald-600" />,
      shortDesc: "Licensed gas pipe installations, appliance connections, and urgent leak diagnostics.",
      fullDesc:
        "Gas requires certified expertise. Our licensed gasfitters manage LPG/Natural Gas line extensions, stove connections, gas fire installations, and conduct thorough pressure drop tests to guarantee safety.",
      bullets: [
        "Gas leak emergency search & repair",
        "LPG & Natural Gas line installation & upgrades",
        "Cooktop, stove & heater commissioning",
        "Compliant Gas Safety Certificates provided",
      ],
      pricing: "Compliant & safe hourly rates / fixed quotes.",
      urgencyLevel: "Strict emergency response for gas leaks",
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 text-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-orange-600 mb-2">Our Capabilities</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
            Professional Sydney Plumbing Services
          </h3>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-base font-medium">
            From minor domestic leaks to complex emergency main failures. We come fully equipped to get the job done right the first time.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-8 border border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="bg-slate-50 p-4 rounded-xl inline-block mb-6 group-hover:bg-slate-900 group-hover:text-white transition duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-950 mb-3 group-hover:text-orange-600 transition duration-150">
                  {service.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="w-full py-2.5 px-4 text-center font-bold text-sm text-slate-800 bg-slate-100 hover:bg-slate-950 hover:text-white rounded-lg transition duration-200 cursor-pointer block border border-transparent"
                >
                  Learn More & Price Guide
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* service details modal */}
      {activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform scale-100 transition-all">
            
            {/* Modal header */}
            <div className="bg-slate-950 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-slate-850 p-2 rounded-lg">{activeService.icon}</div>
                <div>
                  <h4 className="text-xl font-black">{activeService.title}</h4>
                  <p className="text-xs text-orange-400 font-bold tracking-wide uppercase mt-0.5">
                    {activeService.urgencyLevel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition focus:outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-405">Service Overview</h5>
                <p className="text-slate-700 text-sm leading-relaxed mt-1">{activeService.fullDesc}</p>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-405 mb-2">Scope of Work Inclusions</h5>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-700">
                  {activeService.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2 items-start font-medium">
                      <CheckCircle className="w-4.5 h-4.5 text-orange-500 fill-orange-200/50 flex-shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200/70 p-4 rounded-xl flex items-center justify-between gap-4">
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-405">Pricing Guide</h5>
                  <p className="text-slate-600 text-xs font-semibold mt-0.5">{activeService.pricing}</p>
                </div>
                <span className="hidden sm:inline bg-orange-100 text-orange-800 text-[10px] uppercase font-bold py-1 px-2.5 rounded-full border border-orange-250">
                  Upfront Fixed Rates
                </span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-200/70 p-4 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="py-2.5 px-5 rounded-lg border border-slate-350 text-slate-700 font-bold hover:bg-slate-100 text-sm"
              >
                Close
              </button>
              <a
                href="tel:0488842112"
                className="py-2.5 px-6 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm uppercase text-center flex items-center justify-center gap-2 shadow"
              >
                <Phone className="w-4 h-4 fill-white" />
                Dispatch Plumber (0488 842 112)
              </a>
            </div>
            
          </div>
        </div>
      )}
    </section>
  );
}
