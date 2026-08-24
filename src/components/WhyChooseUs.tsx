import React from "react";
import { Zap, Tag, ShieldCheck, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const highlights = [
    {
      title: "Fast Response Time",
      icon: <Zap className="w-8 h-8 text-orange-500 fill-orange-505" />,
      desc: "Emergency dispatch within Sydney. We aim to reach your doorstep in under 1 hour so your property is secure.",
    },
    {
      title: "Transparent Fixed Pricing",
      icon: <Tag className="w-8 h-8 text-orange-500" />,
      desc: "Honest, upfront quotes with absolutely zero hidden fees, surprises, or call-out catches. You approve the price before we start.",
    },
    {
      title: "Fully Licensed & Insured",
      icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
      desc: "Work with absolute confidence. All projects are backed by Master Plumbing licenses (#382910C) and comprehensive liability cover.",
    },
    {
      title: "Local Sydney Team",
      icon: <Heart className="w-8 h-8 text-orange-500 fill-orange-505" />,
      desc: "Family-owned and locally operated right here in Sydney. We understand local building codes, plumbing layouts, and suburbs.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-slate-950 text-white scroll-mt-20 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-red-650 rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and trust statement */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs uppercase tracking-widest font-black text-orange-400">Why Choose Aussie Rapid?</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Sydney's Trusted Name for Quality Plumbing
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              We know plumbing problems are stressful. That’s why we’ve built our reputation on three simple pillars: speed, extreme transparency, and master-level execution.
            </p>
            <div className="border-l-4 border-orange-550 pl-4 py-1.5 italic text-slate-400 text-sm">
              "We treat your home like our own. No mess left behind, no quick-patch fixes that fail next week — just robust plumbing built to last."
            </div>
            
            <div className="pt-2">
              <a
                href="tel:0488842112"
                className="inline-flex items-center gap-2 text-white bg-slate-900 border border-slate-800 hover:border-orange-500 px-5 py-3 rounded-lg font-bold text-sm transition"
              >
                Learn More About Our Team
              </a>
            </div>
          </div>

          {/* Right Column: Cards Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800/80 p-6 rounded-2xl space-y-4 hover:border-slate-700 transition duration-300 group hover:shadow-lg"
              >
                <div className="bg-slate-950 p-3 rounded-xl inline-block group-hover:bg-orange-500 group-hover:text-white transition duration-200">
                  {item.icon}
                </div>
                <h4 className="text-lg font-extrabold text-white group-hover:text-orange-405 transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-350 text-xs leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
