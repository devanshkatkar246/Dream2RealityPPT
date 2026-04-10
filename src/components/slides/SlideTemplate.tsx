"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SlideTemplateProps {
  children: ReactNode;
  className?: string;
  slideKey: string;
}

const slideVariants: Variants = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, x: -100, transition: { duration: 0.4, ease: "easeIn" } },
};

export default function SlideTemplate({ children, className, slideKey }: SlideTemplateProps) {
  return (
    <motion.div
      key={slideKey}
      variants={slideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={cn("absolute inset-0 slide-container", className)}
    >
      {children}
    </motion.div>
  );
}
