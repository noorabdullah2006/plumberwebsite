import React from "react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import ServiceArea from "@/components/ServiceArea";
import Testimonials from "@/components/Testimonials";
import PricingCallout from "@/components/PricingCallout";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen text-slate-800 bg-white font-sans antialiased">
      {/* Top Bar for contact numbers */}
      <TopBar />
      
      {/* Primary Sticky Header Menu */}
      <Navbar />
      
      <main className="flex-1">
        {/* Urgent Action Hero section */}
        <Hero />
        
        {/* Main Service Cards (Hydration, pipes, repair details) */}
        <Services />
        
        {/* Core Value Statement Blocks */}
        <WhyChooseUs />
        
        {/* Company Background / Local presence photographer */}
        <About />
        
        {/* Filterable Service Spots coverage */}
        <ServiceArea />
        
        {/* Local Verified customer testimonials */}
        <Testimonials />
        
        {/* Budget Transparencies & Rates guarantees */}
        <PricingCallout />
        
        {/* Comprehensive Booking Inquiries form */}
        <Contact />
      </main>
      
      {/* Footer Navigation references */}
      <Footer />
    </div>
  );
}
