"use client";

import { useState, useEffect } from "react";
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

const SpotlightCursor = dynamic(() => import("@/components/SpotlightCursor"), {
  ssr: false,
});

export default function Home() {
  const [showSpotlight, setShowSpotlight] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      setShowSpotlight(false);
      return;
    }

    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      const pricingEl = document.getElementById("pricing");
      if (!heroEl || !pricingEl) return;

      const heroBottom = heroEl.getBoundingClientRect().bottom;
      const pricingTop = pricingEl.getBoundingClientRect().top;

      const pastHero = heroBottom < window.innerHeight * 0.5;
      const beforePricing = pricingTop > window.innerHeight * 0.3;

      setShowSpotlight(pastHero && beforePricing);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDesktop]);

  return (
    <main className="relative">
      {/* Only mount on desktop — avoids canvas animation loop on mobile */}
      {isDesktop && (
        <SpotlightCursor
          visible={showSpotlight}
          config={{
            radius: 250,
            brightness: 0.12,
            color: "#0ea5e9",
            smoothing: 0.3,
          }}
        />
      )}
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <PricingSection />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
