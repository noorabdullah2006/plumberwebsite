"use client";

import React, { useState, useEffect } from "react";
import { Phone, Menu, X, ShieldAlert, Award, Clock } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "About", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Sticky Main Header */}
      <nav
        className={`sticky top-0 md:top-auto z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-800 py-3"
            : "bg-slate-900 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo area */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-md shadow-md text-white">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors uppercase">
                  Aussie Rapid
                </span>
                <span className="text-xs uppercase tracking-widest text-slate-400 -mt-1 font-semibold">
                  Plumbing Sydney
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-300 hover:text-orange-400 font-semibold text-sm transition-colors duration-150 uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Primary CTA (Desktop/Tablet) */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href="#contact"
                className="text-slate-300 hover:text-white px-4 py-2 text-sm font-semibold rounded transition"
              >
                Free Quote
              </a>
              <a
                href="tel:0488842112"
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold uppercase px-5 py-2.5 rounded-full shadow-lg hover:shadow-orange-500/20 transition-all duration-300 border border-orange-400/20"
              >
                <Phone className="w-4 h-4 fill-white" />
                Call 0488 842 112
              </a>
            </div>

            {/* Mobile hamburger menu toggle */}
            <div className="flex lg:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-300 hover:text-white p-2 rounded-md focus:outline-none"
                aria-expanded={mobileMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 text-white" />
                ) : (
                  <Menu className="h-6 w-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 shadow-xl animate-fade-in absolute w-full left-0 z-30 transition-all duration-200">
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-orange-400 font-bold uppercase transition rounded"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-800 px-4 space-y-3">
                <div className="flex flex-col gap-2">
                  <a
                    href="tel:0488842112"
                    className="flex justify-center items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-black uppercase text-center py-3 rounded shadow hover:opacity-90"
                  >
                    <Phone className="w-4 h-4 fill-white animate-bounce" />
                    Call Plumber Now
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center py-2 text-slate-400 hover:text-white text-sm"
                  >
                    Or Book Online Form
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Sticky Bottom Call Button for MOBILE devices */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 border-t border-slate-800 px-4 py-3 xl:py-4 flex justify-between items-center sm:hidden shadow-[0_-5px_15px_rgba(0,0,0,0.5)] backdrop-blur-md">
        <a
          href="tel:0488842112"
          className="flex-1 flex justify-center items-center gap-2.5 bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 px-4 rounded-full font-black text-sm uppercase tracking-wide shadow-lg text-center animate-pulse"
        >
          <Phone className="w-4 h-4 fill-white" />
          Tap to Call: 0488 842 112
        </a>
      </div>
    </>
  );
}
