import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { UserCircle2, Monitor, Server, BrainCircuit, Activity } from "lucide-react";

export default function Slide6Architecture() {
  const nodes = [
    { name: "User", icon: <UserCircle2 className="w-12 h-12" />, color: "text-blue-400" },
    { name: "Frontend", icon: <Monitor className="w-12 h-12" />, color: "text-emerald-400" },
    { name: "Backend", icon: <Server className="w-12 h-12" />, color: "text-purple-400" },
    { name: "AI Engine", icon: <BrainCircuit className="w-12 h-12" />, color: "text-rose-400" },
    { name: "Response", icon: <Activity className="w-12 h-12" />, color: "text-pink-400" }
  ];

  return (
    <SlideTemplate slideKey="slide-6" className="justify-center">
      <div className="max-w-6xl w-full flex flex-col gap-16">
        
        <div className="text-left w-full pl-8">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold"
          >
            System <span className="text-gradient">Architecture</span>
          </motion.h2>
        </div>

        <div className="relative mt-20 flex flex-col items-center">
          
          <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl gap-4 md:gap-0">
            {nodes.map((node, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center flex-1 w-full justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.15, duration: 0.6 }}
                  className="flex flex-col items-center gap-4 relative z-10"
                >
                  <div className={`p-6 rounded-2xl glass-card border-white/5 bg-black/60 shadow-[0_0_15px_rgba(255,255,255,0.05)] ${node.color}`}>
                    {node.icon}
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-wider">{node.name}</h4>
                </motion.div>

                {/* Animated connector */}
                {idx < nodes.length - 1 && (
                  <div className="hidden md:flex flex-1 h-32 relative items-center justify-center w-full px-4 -mt-10">
                    <div className="w-full h-1 bg-white/10 rounded-full" />
                    <motion.div 
                      className="absolute left-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      initial={{ width: "0%", opacity: 0 }}
                      animate={{ width: "100%", opacity: [0, 1, 0] }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity, 
                        delay: 0.8 + idx * 0.2,
                        ease: "linear"
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="mt-20 px-8 py-4 rounded-full border-white/10 bg-white/5 inline-block text-white text-xl font-bold uppercase tracking-widest"
          >
            Real-time AI pipeline
          </motion.div>

        </div>

      </div>
    </SlideTemplate>
  );
}
