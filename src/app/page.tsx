"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import PricingSection from "@/components/PricingSection";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StackingWrapper from "@/components/ui/StackingWrapper";

export default function Home() {
  return (
    <main className="relative">
      {/* Spotlight Cursor removed */}
      <Navbar />
      <Hero />
      <StackingWrapper>
        <Services />
        <Portfolio />
        <PricingSection />
        <WhyUs />
        <Testimonials />
        <Contact />
      </StackingWrapper>
      <Footer />
    </main>
  );
}
