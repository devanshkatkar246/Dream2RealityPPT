"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-[100] px-8 py-6 flex items-center pointer-events-none"
    >
      <div className="flex items-center gap-4 pointer-events-auto">
        {/* Logo Icon */}
        <div className="relative w-8 h-8 flex items-center justify-center">
          <div className="absolute inset-0 border border-[#A855F7]/50 rounded-lg rotate-45 shadow-[0_0_20px_rgba(168,85,247,0.4)] bg-gradient-to-br from-[#7C3AED]/20 to-[#EC4899]/20 backdrop-blur-sm" />
          <div className="w-1.5 h-1.5 bg-white rounded-full z-10 shadow-[0_0_10px_white]" />
        </div>

        {/* Brand Name */}
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5">
            <h1 className="text-2xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899]">
              Dream2Reality
            </h1>
            <span className="text-xl font-light text-white/90 tracking-widest uppercase leading-none">AI</span>
          </div>
          <p className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase mt-1">
            By JSDK Coders
          </p>
        </div>
      </div>
    </motion.nav>
  );
}
