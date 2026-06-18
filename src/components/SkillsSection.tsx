"use client";

import { useState } from "react";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb } from "react-icons/si";
import { motion, Variants } from "framer-motion";

const skills = [
  { name: "React", icon: FaReact, color: "text-cyan-400", glow: "rgba(34, 211, 238, 0.2)" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white", glow: "rgba(255, 255, 255, 0.15)" },
  { name: "Node.js", icon: FaNodeJs, color: "text-emerald-500", glow: "rgba(16, 185, 129, 0.2)" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500", glow: "rgba(59, 130, 246, 0.2)" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-400", glow: "rgba(6, 182, 212, 0.2)" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500", glow: "rgba(34, 197, 94, 0.2)" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

export default function SkillsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="glass-panel-neon-green p-6 md:p-8 rounded-2xl border border-white/5 relative overflow-hidden h-full flex flex-col justify-between">
      {/* Title */}
      <div className="flex items-center gap-2 mb-6 select-none shrink-0">
        <span className="text-neon-green font-mono text-xs tracking-widest font-bold">
          // SKILLS
        </span>
        <div className="flex-1 h-px bg-linear-to-r from-neon-green/20 to-transparent" />
      </div>

      {/* Grid of Skill Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 items-center justify-center flex-1"
      >
        {skills.map((skill, index) => {
          const IconComponent = skill.icon;
          return (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.05 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="glass-panel py-5 px-3 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5 cursor-pointer relative group transition-all duration-300 overflow-hidden"
              style={{
                boxShadow: hoveredIndex === index ? `0 0 20px ${skill.glow}` : "none",
                borderColor: hoveredIndex === index ? "rgba(57, 255, 20, 0.3)" : "rgba(255,255,255,0.05)",
              }}
            >
              {/* Inner subtle colored gradient glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-radial-[circle_at_center,_var(--tw-gradient-stops)]"
                style={{
                  backgroundImage: `radial-gradient(circle, ${skill.glow} 0%, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div className={`text-4xl ${skill.color} transition-transform duration-300 group-hover:scale-110`}>
                <IconComponent />
              </div>

              {/* Label */}
              <span className="font-mono text-xs text-slate-300 font-medium group-hover:text-white transition-colors duration-300">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Interactive progress bar */}
      <div className="mt-8 relative w-full h-1 bg-slate-950 rounded-full overflow-hidden shrink-0">
        <motion.div
          className="absolute top-0 bottom-0 bg-neon-green shadow-[0_0_10px_#39ff14] h-full"
          initial={{ left: "0%", width: "16.66%" }}
          animate={{
            left: hoveredIndex !== null ? `${hoveredIndex * 16.66}%` : "0%",
            width: hoveredIndex !== null ? "16.66%" : "100%",
            opacity: hoveredIndex !== null ? 1 : 0.25,
            backgroundColor: hoveredIndex !== null ? "#39ff14" : "#00eaff",
          }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
        />
      </div>
    </div>
  );
}
