"use client";

import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { Compass, Video, BarChart2, Milestone, BookOpen, GitCompare, Sparkles } from "lucide-react";

export default function Slide4Features() {
  const features = [
    { 
      title: "Dream Mapping", desc: "AI converts ideas", reveal: "Career path generated", 
      icon: <Compass className="w-6 h-6 text-white" />, 
      accentBase: "purple", colorStr: "from-purple-500 to-purple-800", iconGlow: "bg-purple-500/30" 
    },
    { 
      title: "Future Simulation", desc: "Career preview", reveal: "Experience future role", 
      icon: <Video className="w-6 h-6 text-white" />, 
      accentBase: "blue", colorStr: "from-blue-500 to-blue-800", iconGlow: "bg-blue-500/30" 
    },
    { 
      title: "Reality Score", desc: "Success probability", reveal: "AI feasibility check", 
      icon: <BarChart2 className="w-6 h-6 text-white" />, 
      accentBase: "pink", colorStr: "from-pink-500 to-pink-800", iconGlow: "bg-pink-500/30" 
    },
    { 
      title: "Actionable Roadmap", desc: "Guided execution", reveal: "Step-by-step plan", 
      icon: <Milestone className="w-6 h-6 text-white" />, 
      accentBase: "rose", colorStr: "from-rose-500 to-rose-800", iconGlow: "bg-rose-500/30" 
    },
    { 
      title: "AI Career Guide", desc: "Interactive quiz", reveal: "Personalized insights", 
      icon: <BookOpen className="w-6 h-6 text-white" />, 
      accentBase: "violet", colorStr: "from-violet-500 to-violet-800", iconGlow: "bg-violet-500/30" 
    },
    { 
      title: "Dream Comparison", desc: "Compare futures", reveal: "Analyze workflows", 
      icon: <GitCompare className="w-6 h-6 text-white" />, 
      accentBase: "gradient", colorStr: "from-purple-500 to-pink-500", iconGlow: "bg-gradient-to-r from-purple-500/30 to-pink-500/30" 
    }
  ];

  const FeatureCard = ({ feature, delay = 0 }: { feature: any, delay?: number }) => {
    // Generate precise Apple-style custom structural classes per card accent color
    const borderHoverClass = (({
      "purple": "group-hover:border-purple-400/50",
      "blue": "group-hover:border-blue-400/50",
      "pink": "group-hover:border-pink-400/50",
      "rose": "group-hover:border-rose-400/50",
      "violet": "group-hover:border-violet-400/50",
      "gradient": "group-hover:border-pink-400/50"
    } as Record<string, string>)[feature.accentBase]) || "group-hover:border-white/40";

    const titleHoverClass = (({
      "purple": "group-hover:text-purple-300",
      "blue": "group-hover:text-blue-300",
      "pink": "group-hover:text-pink-300",
      "rose": "group-hover:text-rose-300",
      "violet": "group-hover:text-violet-300",
      "gradient": "group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300"
    } as Record<string, string>)[feature.accentBase]) || "group-hover:text-white";

    const revealTextClass = (({
      "purple": "text-purple-400",
      "blue": "text-blue-400",
      "pink": "text-pink-400",
      "rose": "text-rose-400",
      "violet": "text-violet-400",
      "gradient": "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
    } as Record<string, string>)[feature.accentBase]) || "text-white";

    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        className="w-full h-full"
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ borderColor: 'rgba(168,85,247,0.2)' }}
          className={`
            group relative p-6 lg:p-7 w-full h-full cursor-default
            rounded-[20px] bg-[#0c0c16]/80 backdrop-blur-xl
            border border-solid transition-all duration-400 
            flex flex-col gap-4 overflow-hidden
            hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]
            ${borderHoverClass}
          `}
        >
          {/* Subtle Accent Background Gradient that bleeds softly on hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${feature.colorStr} opacity-[0.02] group-hover:opacity-[0.08] transition-opacity duration-500 z-0 pointer-events-none`} />

          {/* Icon Header */}
          <div className="relative z-10 flex items-center justify-between mb-2">
            {/* Icon Container with radial glow */}
            <div className={`w-14 h-14 rounded-2xl ${feature.iconGlow} border border-white/10 flex items-center justify-center relative shadow-inner overflow-hidden transition-colors duration-400`}>
              {/* Radial center glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.25)_0%,transparent_70%)]" />
              {/* Icon object with drop blur */}
              <div className="relative z-10 group-hover:scale-110 transition-transform duration-400 drop-shadow-[0_0_12px_rgba(255,255,255,0.7)] group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,1)]">
                {feature.icon}
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-white/5 group-hover:text-white/20 transition-colors duration-500" />
          </div>

          {/* Text Area */}
          <div className="relative z-10 mt-1">
            <h3 className={`text-[22px] font-extrabold text-white transition-all duration-400 tracking-tight leading-snug ${titleHoverClass}`}>
              {feature.title}
            </h3>
            
            <div className="h-[28px] relative overflow-hidden mt-1.5">
              {/* Default Subtitle Row */}
              <p className="absolute inset-0 text-[15px] text-gray-400 opacity-60 group-hover:-translate-y-8 group-hover:opacity-0 transition-all duration-400 font-medium">
                {feature.desc}
              </p>
              
              {/* Animated Reveal Info Row */}
              <p className={`absolute inset-0 text-[12px] font-extrabold uppercase tracking-[0.15em] pt-[3px] translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ${revealTextClass}`}>
                {feature.reveal}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <SlideTemplate slideKey="slide-4" className="justify-center relative overflow-hidden">
      
      {/* Background Depth Enhancements */}
      {/* 1. Subtle radial center focal point */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.06)_0%,transparent_60%)]" />
      {/* 2. Faint structural grid backing gradient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-purple-500/5 blur-[90px] pointer-events-none z-0" />

      <div className="max-w-6xl w-full flex flex-col items-center justify-center relative z-10 px-4 pt-2 h-full">

        {/* Top Header Labeling Strategy */}
        <div className="text-center w-full relative z-20 mb-10 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899] drop-shadow-sm px-6">
              Key Features
            </h2>
            <p className="text-gray-400 text-sm lg:text-base opacity-70 mt-5 lg:mt-6 font-semibold uppercase tracking-[0.2em] drop-shadow-sm">
              AI-powered career decision engine
            </p>
          </motion.div>
        </div>

        {/* Up-scaled Spacing per Requirements: gap-x: 24, gap-y: 28 */}
        <div className="w-full max-w-5xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[24px] gap-y-[28px]">
          {features.map((f, i) => (
            <FeatureCard key={i} feature={f} delay={0.1 + i * 0.1} />
          ))}
        </div>

      </div>
    </SlideTemplate>
  );
}
