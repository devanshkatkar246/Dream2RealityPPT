import { motion, AnimatePresence } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { Sparkles, ArrowRight, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { usePresentation } from "@/context/PresentationContext";

const teamMembers = [
  { name: "Jeet Dubey", role: "Product Strategist & Ideation Lead" },
  { name: "Saanvi Gupta", role: "Presenter & Communications Lead" },
  { name: "Devansh Katkar", role: "Full Stack Developer & AI Arch..." },
  { name: "Kajal Kumawat", role: "Design Review & Documentation..." }
];

const teamMembersFull = [
  { name: "Jeet Dubey", role: "Product Strategist & Ideation Lead" },
  { name: "Saanvi Gupta", role: "Presenter & Communications Lead" },
  { name: "Devansh Katkar", role: "Full Stack Developer & AI Architect (Lead Engineer)" },
  { name: "Kajal Kumawat", role: "Design Review & Documentation Lead" }
];

const floatingMembers = [
  {
    name: "Devansh Katkar",
    role: "Lead Engineer",
    img: "/Devu.jpeg",
    position: "top-[12%] right-[5%] md:right-[15%]",
    duration: 6,
    delay: 0.2,
    size: "w-[95px] h-[95px] md:w-[110px] md:h-[110px]",
    crop: "50% 20%"
  },
  {
    name: "Jeet Dubey",
    role: "Product Strategist",
    img: "/Jeet.jpeg",
    position: "top-[20%] left-[4%] md:left-[10%]",
    duration: 7.5,
    delay: 0.5,
    size: "w-[90px] h-[90px] md:w-[105px] md:h-[105px]",
    crop: "50% 30%"
  },
  {
    name: "Saanvi Gupta",
    role: "Presenter",
    img: "/Saavi.jpeg",
    position: "bottom-[15%] right-[8%] md:right-[16%]",
    duration: 5,
    delay: 0.8,
    size: "w-[85px] h-[85px] md:w-[95px] md:h-[95px]",
    crop: "50% 25%"
  },
  {
    name: "Kajal Kumawat",
    role: "Design Lead",
    img: "/Kajal.jpeg",
    position: "bottom-[22%] left-[4%] md:left-[12%]",
    duration: 8,
    delay: 1.1,
    size: "w-[88px] h-[88px] md:w-[100px] md:h-[100px]",
    crop: "50% 15%"
  }
];

const FloatingPhotos = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-visible">
      {floatingMembers.map((member, idx) => (
        <motion.div
           key={idx}
           className={`absolute ${member.position} flex flex-col items-center pointer-events-auto group`}
           initial={{ opacity: 0, scale: 0.5 }}
           animate={{ 
             opacity: 1, 
             y: [0, -15, 0],
             rotate: [0, (idx % 2 === 0 ? 3 : -3), 0],
             scale: [1, 1.02, 1]
           }}
           transition={{
             opacity: { duration: 1, delay: member.delay },
             y: { repeat: Infinity, duration: member.duration, ease: "easeInOut" },
             rotate: { repeat: Infinity, duration: member.duration * 1.3, ease: "easeInOut" },
             scale: { repeat: Infinity, duration: member.duration * 0.9, ease: "easeInOut" }
           }}
           whileHover={{ scale: 1.1, zIndex: 50, transition: { duration: 0.3 } }}
        >
          {/* Blurred Background Halo */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 blur-[28px] z-[-2] opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Outer Ring & Image Container wrapper with hover lift */}
          <div className="relative rounded-full p-[3px] shadow-[0_0_20px_rgba(236,72,153,0.3)] group-hover:shadow-[0_15px_40px_rgba(236,72,153,0.7)] transition-all duration-500 group-hover:-translate-y-2">
            
            {/* Spinning Gradient Ring Premium Effect */}
            <motion.div 
               className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-400 to-purple-500 z-[-1] opacity-90 group-hover:opacity-100"
               animate={{ rotate: 360 }}
               transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
            />

            {/* Circular Image Container */}
            <div className={`${member.size} rounded-full overflow-hidden flex items-center justify-center border-2 border-black/40 relative bg-black`}>
              <img 
                src={member.img} 
                alt={member.name} 
                className="w-full h-full object-cover filter contrast-[1.05] brightness-[1.08] transition-all duration-300" 
                style={{ objectPosition: member.crop }}
              />
            </div>
          </div>
          
          {/* Label Container with Hover Lift */}
          <div className="mt-4 px-4 py-2 rounded-full glass-card bg-black/60 border border-white/20 backdrop-blur-xl flex flex-col items-center opacity-85 group-hover:opacity-100 group-hover:bg-black/80 group-hover:border-purple-400/50 transition-all duration-400 shadow-[0_4px_20px_rgba(0,0,0,0.5)] group-hover:-translate-y-1">
             <span className="text-[11px] md:text-[13px] font-bold text-white whitespace-nowrap tracking-wide drop-shadow-sm">{member.name}</span>
             <div className="max-h-0 opacity-0 group-hover:max-h-[24px] group-hover:opacity-100 overflow-hidden transition-all duration-400 ease-in-out">
                <span className="text-[9px] md:text-[10px] text-pink-300 font-semibold whitespace-nowrap block pt-1 tracking-wider uppercase">{member.role}</span>
             </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const TeamSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <motion.div
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
      className="absolute bottom-20 left-6 md:bottom-[100px] md:left-10 z-40"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        layout
        whileHover={{ scale: 1.02 }}
        animate={{ width: isHovered ? 400 : 340 }}
        className="glass-card px-[22px] py-[18px] rounded-[18px] border border-purple-500/20 bg-[#0f0f1e]/60 backdrop-blur-[12px] shadow-[0_0_40px_rgba(139,92,246,0.15)] hover:shadow-[0_0_50px_rgba(139,92,246,0.25)] transition-all duration-300"
      >
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
          <Users size={12} className="text-pink-400 flex-shrink-0" /> TEAM JSDK CODERS
        </h3>

        <div className="relative overflow-hidden transition-all duration-300" style={{ height: isHovered ? teamMembers.length * 58 : 48 }}>
          <AnimatePresence mode="popLayout">
            {isHovered ? (
              <motion.div
                key="full-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-[14px]"
              >
                {teamMembersFull.map((member, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-4 min-h-[48px] group/avatar"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-white/20 shadow-[0_0_10px_rgba(236,72,153,0.3)] flex-shrink-0 flex items-center justify-center text-xs font-bold text-white group-hover/avatar:scale-110 transition-transform duration-300">
                      {member.name.charAt(0)}
                    </div>
                    <div className="flex-1 flex flex-col justify-center text-left">
                      <span className="text-sm font-bold text-white leading-tight">{member.name}</span>
                      <span className="text-[9.5px] text-gray-400 leading-[1.3] mt-0.5 line-clamp-2">{member.role}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={currentIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="flex items-center gap-4 absolute inset-0 min-h-[48px] group/avatar"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-white/20 shadow-[0_0_10px_rgba(236,72,153,0.3)] flex-shrink-0 flex items-center justify-center text-xs font-bold text-white">
                  {teamMembers[currentIndex].name.charAt(0)}
                </div>
                <div className="flex-1 flex flex-col justify-center text-left max-w-[240px]">
                  <span className="text-sm font-bold text-white leading-tight truncate">{teamMembers[currentIndex].name}</span>
                  <span className="text-[9.5px] text-gray-400 leading-[1.3] mt-0.5 truncate">{teamMembers[currentIndex].role}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};


export default function Slide1Title() {
  const { nextSlide } = usePresentation();

  return (
    <SlideTemplate slideKey="slide-1" className="justify-center relative">
      <FloatingPhotos />
      
      <div className="flex flex-col items-center max-w-4xl space-y-8 z-10 text-center relative w-full h-full justify-center pointer-events-none">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-purple-300 text-sm font-medium tracking-widest uppercase pointer-events-auto"
        >
          <Sparkles size={16} />
          <span>AI Career Intelligence</span>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-6xl md:text-7xl font-black tracking-tighter leading-tight pointer-events-auto"
        >
          Dream 2 <span className="text-gradient">Reality</span><br />
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-2xl md:text-3xl text-gray-400 font-light max-w-2xl tracking-wider pointer-events-auto"
        >
          AI-powered career simulation<br />
          <span className="text-gradient">By JSDK Coders</span>
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="pt-8 pointer-events-auto"
        >
          <button 
            onClick={nextSlide}
            className="neon-button flex items-center gap-3 text-lg group"
          >
            Start Presentation
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      <TeamSection />
    </SlideTemplate>
  );
}
