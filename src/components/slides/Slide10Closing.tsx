"use client";

import { motion, Variants } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { useEffect, useState } from "react";

export default function Slide10Closing() {
  const [particles, setParticles] = useState<{id: number, size: number, x: number, y: number, duration: number, delay: number}[]>([]);

  useEffect(() => {
    // Generate particles on client side only to avoid hydration mismatch
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      x: Math.random() * 100 - 50, // width spread %
      y: Math.random() * 100 - 50, // height spread %
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  const titleWords1 = "The Future of".split(" ");
  const titleWords2 = "Career Decisions".split(" ");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <SlideTemplate slideKey="slide-10" className="justify-center relative overflow-hidden">
      
      {/* Background Radial Gradient */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-purple-900/30 via-pink-900/10 to-transparent blur-[100px] z-0 pointer-events-none"
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
         {particles.map((p) => (
           <motion.div
             key={p.id}
             className="absolute bg-white/40 rounded-full"
             style={{ width: p.size, height: p.size, left: `calc(50% + ${p.x}%)`, top: `calc(50% + ${p.y}%)` }}
             animate={{ 
               y: [0, -100, 0], 
               x: [0, p.x > 0 ? 50 : -50, 0],
               opacity: [0, 0.8, 0]
             }}
             transition={{ 
               repeat: Infinity, 
               duration: p.duration, 
               delay: p.delay,
               ease: "linear"
             }}
           />
         ))}
      </div>

      <div className="flex flex-col items-center text-center z-10 w-full px-6 relative h-full justify-center">
        
        {/* Glowing Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 lg:mb-8 relative"
        >
           <motion.div 
             animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
             transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
             className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-[15px]"
           />
           <div className="w-16 h-16 md:w-20 md:h-20 bg-black/60 backdrop-blur-xl rounded-full flex items-center justify-center relative border border-white/20 shadow-[0_0_30px_rgba(236,72,153,0.3)]">
             <span className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tighter">D2R</span>
           </div>
        </motion.div>

        {/* Main Title with staggered words */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="mb-6 flex flex-col items-center leading-[1.05]"
        >
          <div className="flex gap-3 md:gap-5 flex-wrap justify-center overflow-hidden pb-2">
            {titleWords1.map((word, idx) => (
              <motion.span key={idx} variants={wordVariants} className="text-5xl md:text-7xl lg:text-[85px] font-black text-white drop-shadow-sm">
                {word}
              </motion.span>
            ))}
          </div>
          <div className="flex gap-3 md:gap-6 flex-wrap justify-center overflow-hidden pb-4">
            {titleWords2.map((word, idx) => (
              <motion.span key={idx} variants={wordVariants} className="text-6xl md:text-8xl lg:text-[100px] font-black text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899] drop-shadow-lg">
                {word}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 0.95 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-xl md:text-3xl text-gray-200 font-medium tracking-[0.2em] uppercase max-w-2xl mt-1 lg:mt-3 drop-shadow-sm"
        >
          Experience before choosing
        </motion.p>
        
        {/* 3 Keywords */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-row flex-wrap items-center justify-center gap-3 md:gap-5 mt-8 md:mt-12"
        >
           <span className="text-[12px] md:text-sm lg:text-base font-bold text-pink-400 tracking-widest uppercase">AI Simulation</span>
           <span className="text-white/20 hidden md:block">•</span>
           <span className="text-[12px] md:text-sm lg:text-base font-bold text-purple-400 tracking-widest uppercase">Reality Score</span>
           <span className="text-white/20 hidden md:block">•</span>
           <span className="text-[12px] md:text-sm lg:text-base font-bold text-emerald-400 tracking-widest uppercase">Smart Roadmap</span>
        </motion.div>

        {/* Bottom Branding */}
         <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.5 }}
           transition={{ delay: 1.8, duration: 1 }}
           className="absolute bottom-8 text-[10px] md:text-xs font-bold tracking-[0.4em] text-white uppercase"
        >
           Dream2Reality AI
        </motion.div>

      </div>
    </SlideTemplate>
  );
}
