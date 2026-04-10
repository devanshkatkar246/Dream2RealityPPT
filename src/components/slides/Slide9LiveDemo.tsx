"use client";

import { motion, Variants } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { ExternalLink, Rocket } from "lucide-react";

export default function Slide9LiveDemo() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const bullets = [
    { text: "Real-time AI career simulation", icon: "⚡" },
    { text: "Instant reality score", icon: "🎯" },
    { text: "Personalized roadmap generated", icon: "🗺" }
  ];

  return (
    <SlideTemplate slideKey="slide-9" className="justify-center relative overflow-hidden">
      {/* Subtle Apple-style Vignette - dark edges, lighter center */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.6)_100%)]" />

      {/* Diffused minimal background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple-500/10 opacity-25 blur-[150px] rounded-full z-0 pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col items-center gap-5 lg:gap-7 relative z-10 -mt-6">

        {/* Floating Orb - Re-sized smaller & minimal glow */}
        <motion.div
           initial={{ opacity: 0, scale: 0.5 }}
           animate={{ 
             opacity: 1, 
             scale: 1,
             y: [0, -12, 0]
           }}
           transition={{ 
             scale: { duration: 0.8, ease: "easeOut" },
             opacity: { duration: 0.8 },
             y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.8 } 
           }}
           className="relative mb-2"
        >
          {/* Soft outer halo (diffused) */}
          <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-[35px]" />
          
          {/* Minimal glass orb body */}
          <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center relative shadow-sm">
             <Rocket size={30} className="text-white opacity-80 relative z-10 -mt-1 ml-1 transform rotate-12" />
          </div>
        </motion.div>

        {/* Center Text Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center w-full z-10"
        >
          {/* Title - Clean text shadow instead of heavy blur layers */}
          <motion.div variants={itemVariants} className="relative">
            <h2 
              className="text-6xl md:text-8xl lg:text-[105px] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899] pb-1"
              style={{ textShadow: '0 0 20px rgba(168,85,247,0.25)' }}
            >
              Live Demo
            </h2>
          </motion.div>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-white font-medium tracking-[0.1em] uppercase mt-2 lg:mt-4 drop-shadow-sm">
            Experience your future in seconds
          </motion.p>
          
          {/* 3 Bullets List - Clean glass pills */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3 lg:gap-4 mt-8 lg:mt-10 items-start lg:items-center">
            {bullets.map((bullet, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
              >
                 <span className="text-[18px] lg:text-[20px]">{bullet.icon}</span>
                 <span className="text-[15px] lg:text-[17px] text-gray-200 text-opacity-90 font-medium tracking-wide">{bullet.text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Box - Refined Solid Gradient Button */}
          <motion.div variants={itemVariants} className="relative mt-4 lg:mt-6 mb-6">
             <a
               href="https://dream2reality-opal.vercel.app/"
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center gap-2 text-xl py-[14px] px-[32px] group relative z-10 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] text-white font-semibold transition-all duration-300 shadow-[0_10px_30px_rgba(168,85,247,0.35)] hover:shadow-[0_15px_40px_rgba(168,85,247,0.55)] hover:-translate-y-[2px] hover:scale-[1.02] active:scale-[0.98]"
             >
               <span className="tracking-wide">Launch Dream2Reality</span>
               <ExternalLink className="w-6 h-6 transition-transform opacity-90 group-hover:opacity-100" />
             </a>
          </motion.div>
        </motion.div>

      </div>
    </SlideTemplate>
  );
}
