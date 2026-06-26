import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import DashboardShowcase from "@/components/DashboardShowcase"; 

export default function Home() {
  return (
    <main className="overflow-hidden">

      <Navbar />

      <Hero />

      <TrustedBy />

      <Features />

      <DashboardShowcase />

      <Pricing />

      <Testimonials />

      <CTA />

      <Footer />

    </main>
  );
}