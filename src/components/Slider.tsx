import { useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1759434775823-40d8b9577a41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsaWFuY2UlMjByZXBhaXIlMjB0ZWNobmljaWFufGVufDF8fHx8MTc2Mzc4Nzk4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Expert Technicians",
    subtitle: "Certified professionals at your service",
    gradient: "from-blue-900/80 via-blue-700/70 to-transparent"
  },
  {
    image: "https://images.unsplash.com/photo-1761079976271-3a78f547ca67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YXNoaW5nJTIwbWFjaGluZXxlbnwxfHx8fDE3NjM4NzU2ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Washing Machine Repair",
    subtitle: "Fast and reliable repair services",
    gradient: "from-purple-900/80 via-purple-700/70 to-transparent"
  },
  {
    image: "https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZWZyaWdlcmF0b3J8ZW58MXx8fHwxNzYzODc1Njg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Refrigerator Solutions",
    subtitle: "Keep your food fresh and safe",
    gradient: "from-cyan-900/80 via-cyan-700/70 to-transparent"
  },
  {
    image: "https://images.unsplash.com/photo-1646592491578-01b3053d9053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwb3ZlbnxlbnwxfHx8fDE3NjM4NzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Oven & Microwave Service",
    subtitle: "Professional heating appliance repairs",
    gradient: "from-orange-900/80 via-orange-700/70 to-transparent"
  }
];

export function HomeSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient}`}></div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="max-w-3xl"
              >
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-4 drop-shadow-2xl">
                  {slides[currentSlide].title}
                </h2>
                <p className="text-xl sm:text-2xl md:text-3xl text-white/95 drop-shadow-lg">
                  {slides[currentSlide].subtitle}
                </p>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100px" }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="h-1 bg-white mt-6 rounded-full"
                ></motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-2 sm:p-3 transition-all hover:scale-110 border border-white/30"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-2 sm:p-3 transition-all hover:scale-110 border border-white/30"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all ${
              index === currentSlide
                ? "w-8 sm:w-10 h-2 sm:h-2.5 bg-white rounded-full"
                : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/50 hover:bg-white/75 rounded-full"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-6 right-6 z-20 bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
}
