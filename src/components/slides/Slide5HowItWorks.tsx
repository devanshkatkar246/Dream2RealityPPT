import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { User, Cpu, Play, Route, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Slide5HowItWorks() {
  const flow = [
    { text: "User Dream", icon: <User className="w-8 h-8" /> },
    { text: "AI Analysis", icon: <Cpu className="w-8 h-8" /> },
    { text: "Simulation Generated", icon: <Play className="w-8 h-8" /> },
    { text: "Roadmap Created", icon: <Route className="w-8 h-8" /> },
    { text: "Score Calculated", icon: <CheckCircle2 className="w-8 h-8" /> },
  ];

  return (
    <SlideTemplate slideKey="slide-5" className="justify-center">
      <div className="max-w-6xl w-full flex flex-col gap-12">
        
        <div className="text-center w-full">
          <motion.h2 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold"
          >
            How It <span className="font-light text-purple-400">Works</span>
          </motion.h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between w-full mt-16 px-4">
          {flow.map((step, idx) => (
            <div key={idx} className="flex flex-col md:flex-row items-center gap-4 md:gap-0 relative w-full justify-center">
              
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.2, duration: 0.5 }}
                className="relative z-10 flex flex-col items-center gap-6"
              >
                <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-white relative">
                  {/* Step number indicator */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-purple-600 border-2 border-black flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  {step.icon}
                </div>
                <p className="text-xl font-medium text-center w-32 tracking-tight">
                  {step.text}
                </p>
              </motion.div>

              {/* Arrow */}
              {idx < flow.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.2, duration: 0.5 }}
                  className="hidden md:flex flex-1 justify-center relative z-0 mx-4"
                >
                  <ArrowRight className="text-white/20 w-12 h-12" />
                  <motion.div 
                    animate={{ x: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 flex items-center justify-center text-purple-500"
                  >
                    <ArrowRight className="w-12 h-12" />
                  </motion.div>
                </motion.div>
              )}
            </div>
          ))}
        </div>

      </div>
    </SlideTemplate>
  );
}
