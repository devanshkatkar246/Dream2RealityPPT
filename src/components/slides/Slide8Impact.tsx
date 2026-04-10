"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { useEffect, useState } from "react";
import { Target, TrendingDown, Activity, Cpu, Timer, Zap, Sparkles } from "lucide-react";

function Counter({ from, to, suffix = "", duration = 2 }: { from: number, to: number, suffix?: string, duration?: number }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration, ease: "easeOut" });
      return controls.stop;
    }
  }, [count, inView, to, duration]);

  return (
    <motion.span
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true }}
      className="text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-purple-100 to-gray-400 drop-shadow-sm"
    >
      {rounded}
    </motion.span>
  );
}

export default function Slide8Impact() {
  const stats = [
    { value: 95, suffix: "%", label: "Career clarity after simulation", icon: Target, glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] hover:border-purple-500/40" },
    { value: 80, suffix: "%", label: "Reduction in wrong career choices", icon: TrendingDown, glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.15)] hover:border-pink-500/40" },
    { value: 10, suffix: "x", label: "Increase in decision confidence", icon: Activity, glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] hover:border-purple-500/40" },
    { value: 100, suffix: "K+", label: "Simulations generated", icon: Cpu, glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.15)] hover:border-pink-500/40" },
    { value: 5, suffix: "min", label: "To evaluate a career path", icon: Timer, glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] hover:border-purple-500/40" },
    { value: 3, suffix: "x", label: "Faster decision making", icon: Zap, glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.15)] hover:border-pink-500/40" }
  ];

  return (
    <SlideTemplate slideKey="slide-8" className="justify-center">
      <div className="max-w-6xl w-full flex flex-col items-center justify-center relative z-10 px-6 h-full pb-6 pt-4 lg:pt-8">
        
        {/* Header Section */}
        <div className="text-center w-full relative z-20 mb-8 lg:mb-12 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-purple-300 text-[10px] lg:text-xs font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles size={14} />
            <span>AI-Driven Career Intelligence</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899] drop-shadow-sm"
          >
            Our Impact
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-sm lg:text-lg mt-3 lg:mt-4 font-medium uppercase tracking-[0.1em]"
          >
            Transforming career decisions with AI-powered simulations
          </motion.p>
        </div>

        {/* 2x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 w-full max-w-5xl mx-auto z-10">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.1, duration: 0.6, ease: "easeOut" }}
                className="group relative"
              >
                <div className={`
                  glass-card rounded-[20px] p-5 lg:p-8 flex flex-col items-center justify-center text-center 
                  bg-black/40 backdrop-blur-md border border-white/10 
                  transition-all duration-300 transform group-hover:-translate-y-2
                  ${stat.glow} h-full w-full
                `}>
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/10 text-gray-400 group-hover:text-white">
                    <Icon size={20} />
                  </div>
                  
                  <div className="flex items-baseline justify-center mb-1">
                    <Counter from={0} to={stat.value} suffix={stat.suffix} />
                  </div>

                  <p className="text-xs lg:text-sm text-gray-400 font-medium leading-snug px-2">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 lg:mt-12 text-[9px] lg:text-[11px] text-gray-500 uppercase tracking-[0.2em] font-bold text-center"
        >
          Based on simulation testing & projected student adoption
        </motion.div>

      </div>
    </SlideTemplate>
  );
}
