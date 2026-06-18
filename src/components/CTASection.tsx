"use client";

import { Send, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <div className="w-full relative overflow-hidden rounded-2xl glass-panel p-6 md:p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_30px_rgba(57,255,20,0.02)] select-none">
      
      {/* Background glow effects */}
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-neon-green/5 rounded-full blur-2xl" />
      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-neon-cyan/5 rounded-full blur-2xl" />

      {/* Left side details */}
      <div className="flex items-center gap-5 flex-col md:flex-row text-center md:text-left">
        <div className="w-14 h-14 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center text-neon-green shadow-[0_0_20px_rgba(57,255,20,0.15)] animate-cyber-float shrink-0">
          <Send className="w-6 h-6 rotate-45" />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-lg md:text-xl font-bold font-mono tracking-tight text-white">
            Let's build something amazing together.
          </h2>
          <p className="text-xs md:text-sm text-slate-400">
            I'm available for freelance and full-time opportunities.
          </p>
        </div>
      </div>

      {/* Right side contact button */}
      <motion.a
        href="mailto:contact@surajtech.dev"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-2 px-6 py-3 bg-neon-green text-slate-950 hover:bg-neon-green-glow rounded-xl font-mono text-sm font-bold shadow-[0_0_25px_rgba(57,255,20,0.4)] hover:shadow-[0_0_35px_rgba(57,255,20,0.65)] transition-all duration-300 group shrink-0 cursor-pointer"
      >
        <span>Get In Touch</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </motion.a>

    </div>
  );
}
