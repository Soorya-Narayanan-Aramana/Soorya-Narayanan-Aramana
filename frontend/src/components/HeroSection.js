import React from "react";
import { Button } from "./ui/button";
import { Instagram, ShoppingBag } from "lucide-react";

const HeroSection = () => {
  const handleOrderNow = () => {
    window.open("https://instagram.com/sooryaspacelegend", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-orange-600/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-orange-400/8 rounded-full blur-lg animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-orange-100 to-orange-300 bg-clip-text text-transparent leading-tight">
            SNA
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-orange-400 tracking-wider">
            INCORPORATION
          </p>
        </div>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
          Cool stuff, right at school
        </p>
        
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Your go-to destination for trendy stationery, unique keychains, fun stickers, 
          and all the school essentials that make learning awesome!
        </p>

        {/* CTA Button */}
        <div className="space-y-6">
          <Button
            onClick={handleOrderNow}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-bold py-6 px-12 text-lg rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40"
          >
            <ShoppingBag className="mr-3 h-6 w-6" />
            Order Now
          </Button>
          
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <Instagram className="h-4 w-4" />
            <span className="text-sm">@sooryaspacelegend</span>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all duration-300">
            <div className="text-orange-400 mb-3">📚</div>
            <h3 className="text-white font-semibold mb-2">Quality Stationery</h3>
            <p className="text-gray-400 text-sm">Premium pens, notebooks, and supplies</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all duration-300">
            <div className="text-orange-400 mb-3">🔑</div>
            <h3 className="text-white font-semibold mb-2">Trendy Keychains</h3>
            <p className="text-gray-400 text-sm">Unique designs that express your style</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all duration-300">
            <div className="text-orange-400 mb-3">⭐</div>
            <h3 className="text-white font-semibold mb-2">Fun Stickers</h3>
            <p className="text-gray-400 text-sm">Colorful stickers for every personality</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;