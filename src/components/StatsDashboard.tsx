"use client";

import { Rocket, Code, Users, Trophy } from "lucide-react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: { 
    opacity: 1, 
    x: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 }
  },
};

export default function StatsDashboard() {

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Title */}
      <div className="flex items-center gap-2 mb-2 select-none">
        <span className="text-neon-cyan font-mono text-xs tracking-widest font-bold">
          // SYSTEM DASHBOARD
        </span>
        <div className="flex-1 h-px bg-linear-to-r from-neon-cyan/20 to-transparent" />
      </div>

      {/* Cards List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col gap-4"
      >
        {/* Card 1: Projects Completed */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, borderColor: "rgba(57, 255, 20, 0.3)" }}
          className="glass-panel p-4 rounded-xl flex items-center justify-between transition-all duration-300 relative group overflow-hidden border border-white/5 hover:shadow-neon-green/5"
        >
          {/* Subtle backglow */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-green/5 rounded-full blur-2xl group-hover:bg-neon-green/10 transition-colors duration-500" />
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-neon-green/10 border border-neon-green/20 flex items-center justify-center text-neon-green shadow-[0_0_15px_rgba(57,255,20,0.15)] group-hover:shadow-[0_0_25px_rgba(57,255,20,0.4)] transition-all duration-300">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-2xl font-bold font-mono tracking-tight text-white">12+</h4>
              <p className="text-xs text-slate-400 font-mono">Projects Completed</p>
            </div>
          </div>

          {/* Sparkline chart */}
          <div className="w-20 h-10 flex items-end">
            <svg className="w-full h-full" viewBox="0 0 80 40">
              <defs>
                <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#39ff14" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#39ff14" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Shaded Area under curve */}
              <motion.path
                d="M 5,38 L 5,30 L 18,25 L 30,32 L 45,15 L 58,22 L 75,5 L 75,38 Z"
                fill="url(#greenGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              {/* Line path */}
              <motion.path
                d="M 5,30 L 18,25 L 30,32 L 45,15 L 58,22 L 75,5"
                fill="transparent"
                stroke="#39ff14"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <motion.circle
                cx="75"
                cy="5"
                r="3"
                fill="#39ff14"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.8, type: "spring" }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Card 2: Years of Experience */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, borderColor: "rgba(0, 234, 255, 0.3)" }}
          className="glass-panel p-4 rounded-xl flex items-center justify-between transition-all duration-300 relative group overflow-hidden border border-white/5 hover:shadow-neon-cyan/5"
        >
          {/* Subtle backglow */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/5 rounded-full blur-2xl group-hover:bg-neon-cyan/10 transition-colors duration-500" />

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan shadow-[0_0_15px_rgba(0,234,255,0.15)] group-hover:shadow-[0_0_25px_rgba(0,234,255,0.4)] transition-all duration-300">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-2xl font-bold font-mono tracking-tight text-white">4+</h4>
              <p className="text-xs text-slate-400 font-mono">Years of Experience</p>
            </div>
          </div>

          {/* Wave line chart */}
          <div className="w-20 h-10 flex items-end">
            <svg className="w-full h-full" viewBox="0 0 80 40">
              <defs>
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00eaff" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00eaff" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 5,38 L 5,20 Q 20,5 35,22 T 65,18 L 75,10 L 75,38 Z"
                fill="url(#cyanGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.7 }}
              />
              <motion.path
                d="M 5,20 Q 20,5 35,22 T 65,18 L 75,10"
                fill="transparent"
                stroke="#00eaff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
              />
              <motion.circle
                cx="75"
                cy="10"
                r="3"
                fill="#00eaff"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2, type: "spring" }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Card 3: Happy Clients */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, borderColor: "rgba(57, 255, 20, 0.3)" }}
          className="glass-panel p-4 rounded-xl flex items-center justify-between transition-all duration-300 relative group overflow-hidden border border-white/5 hover:shadow-neon-green/5"
        >
          {/* Subtle backglow */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-green/5 rounded-full blur-2xl group-hover:bg-neon-green/10 transition-colors duration-500" />

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-neon-green/10 border border-neon-green/20 flex items-center justify-center text-neon-green shadow-[0_0_15px_rgba(57,255,20,0.15)] group-hover:shadow-[0_0_25px_rgba(57,255,20,0.4)] transition-all duration-300">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-2xl font-bold font-mono tracking-tight text-white">10+</h4>
              <p className="text-xs text-slate-400 font-mono">Happy Clients</p>
            </div>
          </div>

          {/* Bar chart */}
          <div className="w-20 h-10 flex items-end justify-between px-1">
            {[10, 18, 14, 22, 32].map((height, i) => (
              <div key={i} className="w-2.5 h-full flex items-end bg-slate-900 rounded-t-xs">
                <motion.div
                  className="w-full rounded-t-xs bg-neon-green/75"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(height / 40) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15, type: "spring" }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Card 4: Technologies Mastered */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, borderColor: "rgba(0, 234, 255, 0.3)" }}
          className="glass-panel p-4 rounded-xl flex items-center justify-between transition-all duration-300 relative group overflow-hidden border border-white/5 hover:shadow-neon-cyan/5"
        >
          {/* Subtle backglow */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/5 rounded-full blur-2xl group-hover:bg-neon-cyan/10 transition-colors duration-500" />

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan shadow-[0_0_15px_rgba(0,234,255,0.15)] group-hover:shadow-[0_0_25px_rgba(0,234,255,0.4)] transition-all duration-300">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-2xl font-bold font-mono tracking-tight text-white">5</h4>
              <p className="text-xs text-slate-400 font-mono">Technologies Mastered</p>
            </div>
          </div>

          {/* Circular progress bar */}
          <div className="w-12 h-12 relative flex items-center justify-center select-none">
            <svg className="w-12 h-12 transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="18"
                className="stroke-slate-900"
                strokeWidth="3.5"
                fill="transparent"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="18"
                className="stroke-neon-cyan"
                strokeWidth="3.5"
                fill="transparent"
                strokeDasharray="113"
                initial={{ strokeDashoffset: 113 }}
                whileInView={{ strokeDashoffset: 11.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[9px] font-mono font-bold text-white">90%</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
