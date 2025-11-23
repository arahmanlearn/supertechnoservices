import { Phone, Mail, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center">
          <div className="mb-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl mb-2">
              Super Techno Services
            </h1>
            <div className="w-32 h-1 bg-white mx-auto rounded-full"></div>
          </div>
          <p className="text-xl sm:text-2xl mb-8 text-blue-100">
            Professional doorstep repair for Washing Machines, Refrigerators & Ovens
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Now: +91 98765 43210
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-lg hover:bg-blue-600 transition-colors border-2 border-white"
            >
              Get Free Quote
            </a>
          </div>
          <div className="flex flex-wrap gap-6 justify-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span>Same Day Service</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span>Certified Technicians</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span>90 Day Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}