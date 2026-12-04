import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import ProductCatalog from "@/components/ProductCatalog";
import DispatchedProofSection from "@/components/DispatchedProofSection";
import WorkflowSection from "@/components/WorkflowSection";
import BespokeQuoteBuilder from "@/components/BespokeQuoteBuilder";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <ProductCatalog />
        <DispatchedProofSection />
        <WorkflowSection />
        <BespokeQuoteBuilder />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
