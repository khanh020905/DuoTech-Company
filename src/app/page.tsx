import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import PricingSection from "@/components/PricingSection";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <PricingSection />
      <WhyUs />
      <Testimonials />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}
