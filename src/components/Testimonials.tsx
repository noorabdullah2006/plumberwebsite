"use client";

import React, { useState } from "react";
import { Star, ShieldCheck, ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";

interface Review {
  name: string;
  suburb: string;
  rating: number;
  jobType: string;
  date: string;
  text: string;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews: Review[] = [
    {
      name: "David M.",
      suburb: "Bondi",
      rating: 5,
      jobType: "Burst Pipe Repair",
      date: "Last Sunday (Emergency)",
      text: "Had a major burst pipe flooding my kitchen at 11 PM on a Sunday. Jack arrived within 45 minutes of my call and had the water isolated and the pipe repaired in no time. Flat rate as quoted, no emergency surcharges. Extremely professional local service!",
    },
    {
      name: "Sarah L.",
      suburb: "Parramatta",
      rating: 5,
      jobType: "Blocked Drain Cleared",
      date: "2 weeks ago",
      text: "Very impressed with the transparency. They gave me a fixed upfront quote to clear my tree-root blocked sewer line using their hydrojet and CCTV camera, and that is exactly what I paid. Cleaned up everything afterwards. Will definitely use again.",
    },
    {
      name: "Michael T.",
      suburb: "Chatswood",
      rating: 5,
      jobType: "Gas Hot Water System Install",
      date: "1 month ago",
      text: "Our hot water heater died on a chilly morning. Called Aussie Rapid, and by 3 PM they had installed a brand new premium Rheem gas system. Neat plumbing work, gas compliance certificate issued immediately, and they disposed of the old tank. Highly recommend!",
    },
    {
      name: "Elena R.",
      suburb: "Surry Hills",
      rating: 5,
      jobType: "Bathroom Fixtures Fitting",
      date: "Last month",
      text: "Aussie Rapid completed the plumbing fitouts for our bathroom renovation. The guys were incredibly punctual, clean layout planning, and took their time to make sure alignment was perfect. Taps and vanity looks flawless.",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-20 bg-slate-50 text-slate-905 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs uppercase tracking-widest font-black text-orange-600 mb-2">Customer Feedback</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
            Loved By Sydney Locals
          </h3>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 rounded-full" />
          <p className="text-slate-655 mt-4 text-base font-semibold">
            We let our quality workmanship and honest customer service speak for itself.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto relative px-4">
          
          {/* Main Card */}
          <div className="bg-white rounded-2xl border border-slate-205 shadow-xl p-8 sm:p-12 relative overflow-hidden transition-all duration-300 transform">
            <MessageSquareQuote className="absolute top-6 right-6 w-16 h-16 text-slate-100 fill-slate-50 -z-0 pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              
              {/* Rating stars */}
              <div className="flex gap-1 items-center">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-700 text-lg md:text-xl font-medium leading-relaxed italic">
                "{reviews[currentIndex].text}"
              </p>

              {/* Lower Credentials Row */}
              <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="font-extrabold text-slate-950 text-base">
                    {reviews[currentIndex].name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {reviews[currentIndex].suburb}, NSW
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 items-center text-xs">
                  <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded border border-slate-200">
                    {reviews[currentIndex].jobType}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-600 font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    Verified Customer
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              type="button"
              onClick={handlePrev}
              className="p-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition shadow hover:shadow-lg focus:outline-none cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-1.5">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? "bg-orange-600 w-7"
                      : "bg-slate-200 hover:bg-slate-350"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="p-3 rounded-full bg-slate-900 text-white hover:bg-slate-850 transition shadow hover:shadow-lg focus:outline-none cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
