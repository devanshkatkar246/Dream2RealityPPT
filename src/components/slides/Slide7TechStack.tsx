import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { Layers, ServerCog, Cpu, CloudLightning } from "lucide-react";

export default function Slide7TechStack() {
  const stacks = [
    { name: "Frontend", tech: "Next.js / React", icon: <Layers className="w-16 h-16 text-purple-400" /> },
    { name: "Backend", tech: "Node.js", icon: <ServerCog className="w-16 h-16 text-pink-400" /> },
    { name: "AI Engine", tech: "OpenRouter  Gemini API  Groq API", icon: <Cpu className="w-16 h-16 text-purple-300" /> },
    { name: "Deployment", tech: "Vercel", icon: <CloudLightning className="w-16 h-16 text-pink-300" /> },
  ];

  return (
    <SlideTemplate slideKey="slide-7" className="justify-center">
      <div className="max-w-5xl w-full flex flex-col gap-16">

        <div className="text-right w-full pr-8">
          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold"
          >
            Tech <span className="text-gradient">Stack</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {stacks.map((stack, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.15, duration: 0.5, type: "spring", bounce: 0.4 }}
              className="glass-card p-10 rounded-3xl flex flex-col items-center gap-6 glass-card-hover group cursor-default"
            >
              <div className="group-hover:scale-110 transition-transform duration-300">
                {stack.icon}
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-2">{stack.name}</p>
                <h3 className="text-2xl font-bold text-white">{stack.tech}</h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </SlideTemplate>
  );
}
