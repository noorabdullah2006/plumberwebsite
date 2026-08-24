import React from "react";
import { ShieldAlert, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-900 pb-24 sm:pb-8 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Foot top layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-orange-500 to-red-655 p-1 px-2 rounded text-white font-black text-sm">
                ARP
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white uppercase">
                  Aussie Rapid
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 -mt-1 font-bold">
                  Plumbing Sydney
                </span>
              </div>
            </a>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xs font-semibold">
              Leading emergency plumbing repair service staged across Greater Sydney. Licensed master plumbers operating 24 hours a day, 7 days a week.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900 text-slate-450 hover:text-white hover:bg-slate-800 p-2.5 rounded-full transition flex items-center justify-center"
                aria-label="Facebook"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900 text-slate-450 hover:text-white hover:bg-slate-800 p-2.5 rounded-full transition flex items-center justify-center"
                aria-label="Instagram"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">Navigation</h4>
            <div className="flex flex-col gap-2.5 text-slate-500 font-bold text-xs uppercase">
              <a href="#services" className="hover:text-orange-400 transition">Services</a>
              <a href="#why-choose-us" className="hover:text-orange-400 transition">Why Choose Us</a>
              <a href="#about" className="hover:text-orange-400 transition">About Family Team</a>
              <a href="#reviews" className="hover:text-orange-400 transition">Reviews</a>
              <a href="#contact" className="hover:text-orange-400 transition">Book Inspection</a>
            </div>
          </div>

          {/* Service Area Region Summary */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">Sydney Regions Served</h4>
            <div className="flex flex-wrap gap-2 text-2xs uppercase font-bold text-slate-500">
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">Sydney CBD</span>
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">Eastern Suburbs</span>
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">Inner West</span>
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">North Shore</span>
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">Northern Beaches</span>
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">Hills District</span>
              <span className="bg-slate-900 py-1 px-2.5 rounded border border-slate-850">Western Sydney</span>
            </div>
            <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
              Serving: Bondi, Parramatta, Chatswood, Manly, Penrith, Mascot, Newtown, Randwick, Ryde, Double Bay, Marrickville and surrounding suburbs.
            </p>
          </div>

        </div>

        {/* Footer Bottom Credentials Bar */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-xs text-slate-600 font-bold">
          
          <div className="space-y-1">
            <p>© {currentYear} Aussie Rapid Plumbing. All Rights Reserved.</p>
            <p className="text-2xs text-slate-700 uppercase tracking-wide">
              Lic No. 382910C (NSW fair trading compliant gas & plumbing license)
            </p>
          </div>
          
          <div className="flex gap-4">
            <a href="#services" className="hover:text-slate-400 transition">Privacy Statement</a>
            <span>•</span>
            <a href="#contact" className="hover:text-slate-400 transition">Terms of Service</a>
            <span>•</span>
            <a href="#contact" className="hover:text-slate-400 transition">Sitemap</a>
          </div>

        </div>

      </div>
    </footer>
  );
}
