"use client";

import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { MonitorPlay, Brain, GitCompare, Map, CheckCircle2 } from "lucide-react";

export default function Slide3Solution() {
  const cards = [
    {
      icon: <MonitorPlay className="w-7 h-7 lg:w-8 lg:h-8 text-pink-400 group-hover:text-pink-300 transition-colors" />,
      title: "AI Career Simulation",
      desc: "Experience real career journeys",
      bgClass: "bg-black/60",
      glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.2)] hover:border-pink-500/40"
    },
    {
      icon: <Brain className="w-7 h-7 lg:w-8 lg:h-8 text-purple-400 group-hover:text-purple-300 transition-colors" />,
      title: "Reality Score Engine",
      desc: "Feasibility & difficulty analysis",
      bgClass: "bg-black/60",
      glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] hover:border-purple-500/40"
    },
    {
      icon: <GitCompare className="w-7 h-7 lg:w-8 lg:h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />,
      title: "Dream Comparison",
      desc: "Compare multiple career options",
      bgClass: "bg-black/60",
      glow: "hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] hover:border-blue-500/40"
    },
    {
      icon: <Map className="w-7 h-7 lg:w-8 lg:h-8 text-emerald-400 group-hover:text-emerald-300 transition-colors" />,
      title: "Smart Roadmap",
      desc: "Step-by-step execution plan",
      bgClass: "bg-black/60",
      glow: "hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] hover:border-emerald-500/40"
    }
  ];

  const bullets = [
    "Experience careers before choosing",
    "AI-powered decision intelligence",
    "Compare multiple future paths",
    "Get actionable roadmap"
  ];

  return (
    <SlideTemplate slideKey="slide-3" className="justify-center">
      <div className="max-w-[1400px] w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-20 px-8 lg:px-12 h-full py-12">
        
        {/* Left Side: Text Description */}
        <div className="flex-1 w-full flex flex-col justify-center text-left relative z-20 space-y-6 lg:space-y-8 max-w-[650px] mx-auto lg:mx-0">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl lg:text-7xl xl:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899] drop-shadow-sm pb-1"
            >
              Our Solution
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1.5 lg:h-2 bg-gradient-to-r from-pink-500 to-purple-500 mt-4 lg:mt-5 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.5)]"
            />
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[15px] lg:text-[17px] xl:text-[19px] text-gray-300 font-light leading-relaxed"
          >
            We built an AI-powered career simulation platform that allows students to explore, compare, and validate career paths before committing. The system analyzes user interests, simulates real career journeys, calculates feasibility, and generates a guided roadmap for execution.
          </motion.p>

          <div className="pt-2 lg:pt-4">
            {bullets.map((bullet, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + (idx * 0.15) }}
                className="flex items-center gap-3 lg:gap-4 mb-3 lg:mb-4"
              >
                <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center border border-pink-500/30 flex-shrink-0 shadow-[0_0_10px_rgba(236,72,153,0.2)]">
                  <CheckCircle2 size={12} className="text-pink-400" />
                </div>
                <span className="text-sm lg:text-[16px] xl:text-[18px] text-gray-200 font-medium">
                  {bullet}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Stacked Vertical Cards */}
        <div className="flex-1 w-full relative flex flex-col justify-center items-center lg:items-end mr-0 lg:mr-8 xl:mr-16">
          <div className="w-full max-w-[500px] xl:max-w-[580px] flex flex-col relative z-10">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 100 }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  y: [0, -6, 0]
                }}
                transition={{ 
                  delay: 0.4 + idx * 0.2, // Slide in stagger
                  duration: 0.6, 
                  ease: "easeOut",
                  y: {
                    duration: 4 + (idx % 2.5),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1 + idx * 0.3
                  }
                }}
                whileHover={{ 
                  x: -15, // pop out left
                  scale: 1.02,
                  zIndex: 40,
                  transition: { duration: 0.2 }
                }}
                style={{ zIndex: 30 - idx }} // ensures top cards stack fully over bottom cards initially
                className={`
                  relative group
                  ${idx > 0 && '-mt-3 lg:-mt-5 xl:-mt-6'} 
                  glass-card rounded-[18px] lg:rounded-[22px] p-5 lg:p-6 xl:p-7
                  flex items-center gap-5 lg:gap-6 
                  ${card.bgClass} backdrop-blur-[20px] border border-white/10 
                  transition-all duration-300 transform
                  ${card.glow}
                  shadow-[0_15px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)]
                  cursor-default
                `}
              >
                {/* Icon Container */}
                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-[16px] bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 shadow-inner overflow-hidden relative group-hover:bg-white/10 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                  {card.icon}
                </div>
                
                {/* Text Content */}
                <div className="flex flex-col">
                  <h3 className="text-lg lg:text-xl xl:text-2xl font-bold text-white mb-1 lg:mb-1.5 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                    {card.title}
                  </h3>
                  <p className="text-xs lg:text-[15px] xl:text-[16px] text-gray-400 font-medium leading-snug">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Central Background Glow for contrast */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-[#A855F7]/10 to-[#EC4899]/10 blur-[100px] rounded-full -z-10 pointer-events-none" />
        </div>

      </div>
    </SlideTemplate>
  );
}
