"use client";

import { PresentationProvider, usePresentation } from "@/context/PresentationContext";
import Navbar from "./Navbar";
import CosmicBackground from "./CosmicBackground";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";

interface PresentationControllerProps {
  slides: React.ReactNode[];
}

interface PresentationControllerInnerProps {
  slides: React.ReactNode[];
}

function PresentationControllerInner({ slides }: PresentationControllerInnerProps) {
  const { currentSlide, totalSlides, nextSlide, prevSlide } = usePresentation();

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col relative bg-transparent">
      <CosmicBackground />
      <Navbar />
      {/* Slide Content */}
      <div className="flex-1 w-full h-full relative">
        <AnimatePresence mode="wait">
          <div key={currentSlide} className="w-full h-full">
            {slides[currentSlide]}
          </div>
        </AnimatePresence>
      </div>

      {/* Navigation Layer */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none p-6 flex flex-col gap-4 z-50">
        
        {/* Controls */}
        <div className="flex justify-between items-center w-full max-w-6xl mx-auto pointer-events-auto">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`p-3 rounded-full glass-card transition-all ${
              currentSlide === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-white/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            }`}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Horizontal Step Indicator */}
          <div className="flex gap-3 px-6 py-3 rounded-full glass-card">
            {slides.map((_, index) => (
              <div 
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                  index === currentSlide 
                    ? "w-8 bg-gradient-to-r from-[#A855F7] to-[#EC4899] shadow-[0_0_15px_rgba(168,85,247,0.8)]" 
                    : "bg-white/20"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className={`p-3 rounded-full glass-card transition-all ${
              currentSlide === totalSlides - 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-white/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-6xl mx-auto h-0.5 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] transition-all duration-700 ease-out"
            style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
          />
        </div>

      </div>
    </div>
  );
}

export default function PresentationController({ slides }: PresentationControllerProps) {
  return (
    <PresentationProvider totalSlides={slides.length}>
      <PresentationControllerInner slides={slides} />
    </PresentationProvider>
  );
}
