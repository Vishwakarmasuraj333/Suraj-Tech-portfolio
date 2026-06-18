"use client";

import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      glowColor: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3; // Very slow moving
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 0.5;
        // Randomly neon cyan or neon green
        if (Math.random() > 0.5) {
          this.color = "rgba(0, 234, 255, 0.6)";
          this.glowColor = "rgba(0, 234, 255, 0.3)";
        } else {
          this.color = "rgba(57, 255, 20, 0.6)";
          this.glowColor = "rgba(57, 255, 20, 0.3)";
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.shadowBlur = 4;
        context.shadowColor = this.color;
        context.fillStyle = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0; // reset
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
    }

    const particles: Particle[] = Array.from({ length: 80 }, () => new Particle());

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw horizontal light streaks / scanlines
      ctx.fillStyle = "rgba(255, 255, 255, 0.005)";
      ctx.fillRect(0, 0, width, height);

      // Update and draw particles
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      // Draw subtle connecting lines for nodes close to each other
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const alpha = (1 - dist / 100) * 0.12;
            ctx.strokeStyle = `rgba(0, 234, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep gradient background */}
      <div className="absolute inset-0 bg-radial-[circle_at_top,_var(--tw-gradient-stops)] from-cyber-blue/40 via-cyber-dark to-cyber-bg" />

      {/* Cyber City Skyline silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-[30vh] opacity-20 select-none bg-[radial-gradient(ellipse_at_bottom,rgba(0,234,255,0.05)_0%,transparent_70%)]">
        <svg
          className="w-full h-full text-slate-900"
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          {/* Detailed futuristic city blocks */}
          <path d="M0,300 L0,220 L40,220 L40,240 L80,240 L80,180 L120,180 L120,250 L160,250 L160,150 L200,150 L200,230 L250,230 L250,110 L290,110 L290,260 L330,260 L330,190 L380,190 L380,240 L430,240 L430,130 L480,130 L480,260 L520,260 L520,200 L560,200 L560,170 L600,170 L600,240 L650,240 L650,90 L710,90 L710,250 L760,250 L760,160 L810,160 L810,210 L860,210 L860,140 L910,140 L910,260 L960,260 L960,180 L1010,180 L1010,230 L1060,230 L1060,120 L1110,120 L1110,250 L1150,250 L1150,170 L1200,170 L1200,210 L1250,210 L1250,150 L1300,150 L1300,240 L1360,240 L1360,190 L1440,190 L1440,300 Z" />
          {/* Cyber light paths on buildings */}
          <line x1="270" y1="110" x2="270" y2="260" stroke="rgba(0, 234, 255, 0.4)" strokeWidth="1" strokeDasharray="5,10" />
          <line x1="680" y1="90" x2="680" y2="240" stroke="rgba(57, 255, 20, 0.4)" strokeWidth="1" strokeDasharray="3,15" />
          <line x1="1085" y1="120" x2="1085" y2="250" stroke="rgba(0, 234, 255, 0.4)" strokeWidth="1" strokeDasharray="5,10" />
        </svg>
      </div>

      {/* Cyber Grid Floor (Fading perspective at the bottom of hero area) */}
      <div className="absolute -bottom-[10%] left-0 right-0 h-[400px] overflow-hidden opacity-30 select-none">
        <div className="w-full h-full bg-grid-floor animate-gridmove" />
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent" />
      </div>

      {/* Canvas for active neon particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] bg-neon-cyan/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[25vw] h-[25vw] bg-neon-green/5 rounded-full blur-[100px]" />

      {/* Vertical Scanline overlays */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/2 to-transparent pointer-events-none opacity-5 animate-scanline" />
    </div>
  );
}
