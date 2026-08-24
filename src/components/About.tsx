import React from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Heart, Award } from "lucide-react";

export default function About() {
  const credentials = [
    { label: "10+ Years Trust in Sydney", icon: <CheckCircle2 className="w-5 h-5 text-orange-500" /> },
    { label: "Fully Licensed & Insured", icon: <ShieldCheck className="w-5 h-5 text-orange-500" /> },
    { label: "Master Plumber NSW Members", icon: <Award className="w-5 h-5 text-orange-500" /> },
    { label: "100% Workmanship Guaranteed", icon: <Heart className="w-5 h-5 text-orange-500" /> },
  ];

  return (
    <section id="about" className="py-20 bg-white text-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Photographer / illustration block (real image we generated!) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-950 group">
              <Image
                src="/images/plumber-team.png"
                alt="Aussie Rapid Plumbing Team in Sydney"
                width={800}
                height={600}
                className="w-full h-auto object-cover transform duration-500 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              
              {/* Overlapping Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-4 rounded-xl text-white flex items-center justify-between shadow-lg">
                <div>
                  <p className="text-[10px] uppercase font-bold text-orange-400">Headquarters</p>
                  <p className="text-sm font-bold">Suite 14, 250 Pitt St, Sydney</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-orange-400">Daily Coverage</p>
                  <p className="text-sm font-bold">Sydney Wide Metro</p>
                </div>
              </div>
            </div>
            {/* Outline design frame decoration */}
            <div className="hidden sm:block absolute -top-4 -left-4 w-40 h-40 border-t-4 border-l-4 border-orange-500/20 rounded-tl-2xl pointer-events-none -z-0" />
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-40 h-40 border-b-4 border-r-4 border-orange-500/20 rounded-br-2xl pointer-events-none -z-0" />
          </div>

          {/* Right Column: Text & Story */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-xs uppercase tracking-widest font-black text-orange-655">Who We Are</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              A Local Family-Owned Business You Can Rely On
            </h3>
            <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full" />
            
            <p className="text-slate-655 text-sm md:text-base leading-relaxed">
              Aussie Rapid Plumbing was established with a singular focus: resolving complex plumbing headaches for Sydney homeowners and companies quickly and without premium costs. Over the past decade, we’ve grown from a single tool-van into a synchronized regional fleet of master plumbers, gasfitters, and line inspectors.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Led by veteran plumber Jack Harrison, every vehicle drops at your property fully stocked with over 5,000 specialized components, spare piping parts, and clearing gear. This ensures 90% of our emergency dispatches are completed on the first visit with zero backtracking.
            </p>

            {/* Checklist of assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {credentials.map((cred, idx) => (
                <div key={idx} className="flex gap-2 items-center text-sm font-bold text-slate-800">
                  {cred.icon}
                  <span>{cred.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4 items-center border-t border-slate-100 pt-6">
              <a
                href="tel:0488842112"
                className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs uppercase px-6 py-3 rounded-lg shadow-md hover:shadow-orange-200 transition"
              >
                Call Jack Directly
              </a>
              <div>
                <p className="text-2xs uppercase font-extrabold text-slate-400">Available Now</p>
                <p className="text-sm font-bold text-slate-800">Emergency Plumber Hotline</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
