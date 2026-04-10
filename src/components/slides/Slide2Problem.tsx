import { motion } from "framer-motion";
import SlideTemplate from "./SlideTemplate";
import { Target, Cloud, Eye, Hourglass, Layers, Compass } from "lucide-react";

export default function Slide2Problem() {
  const problems = [
    {
      title: "Career Confusion",
      icon: <Target className="w-5 h-5 lg:w-6 lg:h-6 text-pink-400 group-hover:text-pink-300" />,
      text: <>Students lack <span className="text-white font-bold">clear direction</span></>,
      rotate: -2,
      glowColor: "from-purple-500/20"
    },
    {
      title: "Undefined Aspirations",
      icon: <Cloud className="w-5 h-5 lg:w-6 lg:h-6 text-pink-300 group-hover:text-pink-200" />,
      text: <>Dreams without <span className="text-white font-bold">structure</span></>,
      rotate: 1.5,
      glowColor: "from-pink-500/20"
    },
    {
      title: "No Reality Preview",
      icon: <Eye className="w-5 h-5 lg:w-6 lg:h-6 text-pink-200 group-hover:text-white" />,
      text: <>Careers cannot be <span className="text-white font-bold">tested</span></>,
      rotate: -1.5,
      glowColor: "from-blue-500/20"
    },
    {
      title: "Costly Decisions",
      icon: <Hourglass className="w-5 h-5 lg:w-6 lg:h-6 text-pink-500 group-hover:text-pink-400" />,
      text: <>Years lost <span className="text-white font-bold">switching paths</span></>,
      rotate: 2,
      glowColor: "from-purple-600/20"
    },
    {
      title: "Information Overload",
      icon: <Layers className="w-5 h-5 lg:w-6 lg:h-6 text-[#A855F7] group-hover:text-[#C084FC]" />,
      text: <>Too many options, <span className="text-white font-bold">no clarity</span></>,
      rotate: -1,
      glowColor: "from-[#A855F7]/20"
    },
    {
      title: "No Personal Guidance",
      icon: <Compass className="w-5 h-5 lg:w-6 lg:h-6 text-pink-500 group-hover:text-pink-400" />,
      text: <>Generic advice <span className="text-white font-bold">fails students</span></>,
      rotate: 1,
      glowColor: "from-pink-500/20"
    }
  ];

  return (
    <SlideTemplate slideKey="slide-2" className="justify-center">
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center px-6 lg:px-12 h-full py-8">

        {/* Left Side: Content */}
        <div className="lg:col-span-4 text-left space-y-6 lg:space-y-8 relative z-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl lg:text-7xl xl:text-8xl font-black leading-[1.1] tracking-tight"
            >
              The <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#EC4899]">
                Problem
              </span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-1.5 lg:h-2 bg-gradient-to-r from-pink-500 to-purple-500 mt-5 lg:mt-6 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.5)]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-sm lg:text-[15px] xl:text-[17px] text-gray-400 font-light leading-relaxed max-w-sm"
          >
            Most students either follow what their parents suggest, copy what their friends are doing, or pick whatever seems most popular — without ever truly understanding what that career looks like, what it requires, or how long it'll take to get there.
          </motion.p>
        </div>

        {/* Right Side: Floating Grid */}
        <div className="lg:col-span-8 relative w-full flex items-center justify-center">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 relative z-10 w-full">
            {problems.map((prob, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: prob.rotate,
                  y: [0, -8, 0]
                }}
                transition={{
                  delay: 0.8 + idx * 0.15,
                  duration: 0.6,
                  y: {
                    duration: 4 + (idx % 2.5),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.4
                  }
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: 0,
                  y: -12,
                  transition: { duration: 0.3 }
                }}
                className={`
                  backdrop-blur-xl bg-black/40
                  p-5 xl:p-6 rounded-[18px]
                  border border-white/5 hover:border-pink-500/40 
                  transition-all duration-400
                  group cursor-default
                  shadow-[inset_0_0_20px_rgba(255,255,255,0.02),0_0_20px_rgba(0,0,0,0.4)]
                  hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]
                  flex flex-col gap-4 relative overflow-hidden
                `}
              >
                {/* Radial glow background inner */}
                <div className={`absolute -inset-10 bg-radial bg-gradient-to-r ${prob.glowColor} to-transparent opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-1000 z-[-1]`} />

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 4, delay: idx * 0.3 }}
                  className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-white/10 flex items-center justify-center group-hover:border-pink-500/40 group-hover:bg-pink-500/20 transition-all duration-500 shadow-inner flex-shrink-0 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 filter drop-shadow-[0_0_8px_rgba(236,72,153,0.3)] group-hover:drop-shadow-[0_0_12px_rgba(236,72,153,0.6)]">
                    {prob.icon}
                  </div>
                </motion.div>

                <div className="space-y-1.5 xl:space-y-2 mt-1">
                  <h3 className="text-base lg:text-lg xl:text-xl font-bold text-white group-hover:text-pink-200 transition-colors tracking-tight leading-snug">
                    {prob.title}
                  </h3>
                  <p className="text-xs lg:text-[13px] text-gray-500 group-hover:text-gray-300 font-medium leading-relaxed transition-colors">
                    {prob.text}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Central Atmospheric Glow */}
          <div className="pointer-events-none hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-purple-500/5 to-pink-500/5 blur-[100px] rounded-full z-[-3]" />
        </div>

      </div>
    </SlideTemplate>
  );
}
