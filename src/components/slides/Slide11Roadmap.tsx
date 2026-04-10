import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { Sparkles, Clock, Zap, Rocket } from "lucide-react";

export default function Slide11Roadmap() {
  const phases = [
    {
      id: "PHASE 1",
      title: "Coming Soon",
      accent: "from-emerald-500/10 to-emerald-500/5",
      border: "hover:border-emerald-500/50 border-emerald-500/20",
      glow: "group-hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]",
      textAccent: "text-emerald-400",
      icon: Clock,
      features: [
        "AI Mock Interview Simulator",
        "Peer Learning Network",
        "Mobile App (iOS & Android)"
      ]
    },
    {
      id: "PHASE 2",
      title: "In Development",
      accent: "from-orange-500/10 to-orange-500/5",
      border: "hover:border-orange-500/50 border-orange-500/20",
      glow: "group-hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]",
      textAccent: "text-orange-400",
      icon: Zap,
      features: [
        "College & Exam Roadmap",
        "Global University Matcher",
        "Real Job Listings Integration"
      ]
    },
    {
      id: "PHASE 3",
      title: "Future Vision",
      accent: "from-purple-500/10 to-purple-500/5",
      border: "hover:border-purple-500/50 border-purple-500/20",
      glow: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]",
      textAccent: "text-purple-400",
      icon: Rocket,
      features: [
        "1-on-1 Mentor Booking",
        "Progress Tracking Dashboard",
        "Career Achievement System"
      ]
    }
  ];

  return (
    <SlideTemplate slideKey="slide-11" className="justify-center">
      <div className="max-w-6xl w-full flex flex-col items-center justify-center relative z-10 px-6 h-full pb-8">
        
        {/* Header */}
        <div className="text-center mb-12 lg:mb-20 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-[#EC4899] to-purple-400 drop-shadow-sm px-6">
              WHAT'S COMING NEXT
            </h2>
            <p className="text-gray-300 text-xs lg:text-base mt-4 lg:mt-6 font-bold uppercase tracking-[0.25em]">
              Our vision for Dream2Reality AI
            </p>
          </motion.div>
        </div>

        {/* Roadmap Container */}
        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center">
          
          {/* Continuous Timeline Line & Glowing Dots */}
          <div className="absolute top-[-30px] left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500/30 via-orange-500/30 to-purple-500/30 z-0 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 w-full relative z-10">
            {phases.map((phase, i) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40, x: -30 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: i * 0.2 + 0.2, duration: 0.7, ease: "easeOut" }}
                  className="flex flex-col relative group"
                >
                  {/* Glowing Dot on timeline */}
                  <div className={`absolute -top-[35px] left-1/2 -translate-x-1/2 w-[12px] h-[12px] rounded-full bg-black border-[2px] border-current ${phase.textAccent} shadow-[0_0_15px_currentColor] z-20 hidden md:block transition-all duration-300 group-hover:scale-[1.5] group-hover:bg-current`} />
                  
                  {/* Phase Card */}
                  <div className={`glass-card rounded-[22px] p-6 lg:p-8 flex flex-col h-full bg-gradient-to-b ${phase.accent} bg-black/60 backdrop-blur-md border border-white/10 transition-all duration-400 transform group-hover:-translate-y-3 cursor-default ${phase.border} ${phase.glow}`}>
                    
                    {/* Header Pill */}
                    <div className="flex justify-between items-center mb-6 lg:mb-8">
                      <span className={`text-[10px] lg:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-black/50 border border-white/10 ${phase.textAccent}`}>
                        {phase.id}
                      </span>
                      <Icon size={22} className={`${phase.textAccent} opacity-80`} />
                    </div>

                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-6 lg:mb-8 tracking-tight leading-tight">
                      {phase.title}
                    </h3>

                    {/* Features List */}
                    <ul className="flex flex-col gap-3 lg:gap-4 flex-1">
                      {phase.features.map((feature, idx) => (
                        <li 
                          key={idx}
                          className="flex items-center gap-4 p-3 lg:p-4 rounded-[14px] bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 group/feature"
                        >
                          <div className={`w-6 h-6 rounded-full bg-black/40 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover/feature:border-current group-hover/feature:shadow-[0_0_10px_currentColor] transition-all duration-300 ${phase.textAccent}`}>
                            <Sparkles size={12} className="opacity-70 group-hover/feature:opacity-100" />
                          </div>
                          <span className="text-xs lg:text-sm font-medium text-gray-300 leading-snug group-hover/feature:text-white transition-colors">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Footer Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 lg:mt-20 text-[10px] lg:text-xs text-gray-500 uppercase tracking-[0.4em] font-bold"
        >
          Future Roadmap — Expanding Dream2Reality AI
        </motion.div>

      </div>
    </SlideTemplate>
  );
}
