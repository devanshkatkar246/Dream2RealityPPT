"use client";

import { useEffect, useRef } from "react";

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; opacity: number }[] = [];
    const stars: { x: number; y: number; radius: number; opacity: number }[] = [];
    
    const particleCount = 40;
    const starCount = 150;

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      
      // Initialize Stars
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 0.8 + 0.1,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }

      // Initialize Floating Particles
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3, // Slow movement
          vy: (Math.random() - 0.5) * 0.3, // Slow movement
          radius: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.3 + 0.1,
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw Stars
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Subtle twinkle
        if (Math.random() > 0.98) s.opacity = Math.random() * 0.5 + 0.2;
      });

      // Draw Floating Particles
      particles.forEach((p) => {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        gradient.addColorStop(0, `rgba(168, 85, 247, ${p.opacity})`);
        gradient.addColorStop(1, `rgba(168, 85, 247, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    init();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#020617]">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#111827_0%,_#020617_70%)]" />
      
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.8 }}
      />
      
      {/* Aurora Orbs */}
      <div 
        className="aurora-orb absolute w-[800px] h-[800px] rounded-full blur-[120px] pointer-events-none opacity-20" 
        style={{ 
          background: "rgba(124,58,237,0.4)", 
          top: "-300px", 
          left: "-100px",
          animation: "orb-move-1 20s infinite linear"
        }} 
      />
      <div 
        className="aurora-orb absolute w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none opacity-15" 
        style={{ 
          background: "rgba(236,72,153,0.3)", 
          bottom: "-200px", 
          right: "-100px",
          animation: "orb-move-2 25s infinite linear"
        }} 
      />
    </div>
  );
}
