import React from "react";
import HeroSection from "./HeroSection";
import ProductsSection from "./ProductsSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import { Toaster } from "./ui/toaster";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <ContactSection />
      <Toaster />
    </div>
  );
};

export default HomePage;