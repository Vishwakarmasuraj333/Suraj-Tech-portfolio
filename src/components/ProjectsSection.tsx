"use client";

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: "devconnect",
    title: "DevConnect",
    description: "Developer Social Platform",
    tag: "Full Stack",
    color: "from-cyan-500/25 to-blue-500/5",
    glow: "rgba(0, 234, 255, 0.3)",
    mockupType: "dev",
  },
  {
    id: "streamhub",
    title: "StreamHub",
    description: "Video Streaming App",
    tag: "Next.js / WebRTC",
    color: "from-purple-500/25 to-pink-500/5",
    glow: "rgba(168, 85, 247, 0.3)",
    mockupType: "stream",
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    description: "Project Management Tool",
    tag: "React / Redux",
    color: "from-emerald-500/25 to-teal-500/5",
    glow: "rgba(57, 255, 20, 0.3)",
    mockupType: "tasks",
  },
  {
    id: "shopease",
    title: "ShopEase",
    description: "E-Commerce Platform",
    tag: "Node.js / Stripe",
    color: "from-amber-500/25 to-rose-500/5",
    glow: "rgba(245, 158, 11, 0.3)",
    mockupType: "store",
  },
];

export default function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Mouse move details for 3D Tilt Effect
  const [tilt, setTilt] = useState({ x: 0, y: 0, activeId: "" });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Normalize coordinates (-10 to 10 degrees)
    const rotateX = -(y / (box.height / 2)) * 8;
    const rotateY = (x / (box.width / 2)) * 8;

    setTilt({ x: rotateX, y: rotateY, activeId: id });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, activeId: "" });
  };

  const handleNext = () => {
    if (currentIndex < projects.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Render highly aesthetic custom CSS mockups to keep size lightweight & look premium
  const renderMockup = (type: string) => {
    switch (type) {
      case "dev":
        return (
          <div className="w-full h-full bg-slate-950 p-2 flex flex-col gap-1.5 font-mono text-[8px] text-slate-500 overflow-hidden relative">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-1">
              <span className="text-neon-cyan text-[7px]">&gt;_ dev_connect</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
              </div>
            </div>
            {/* UI Content */}
            <div className="flex gap-2 flex-1 items-stretch">
              {/* Sidebar */}
              <div className="w-12 border-r border-white/5 flex flex-col gap-1 pt-1">
                <div className="h-2 w-full bg-slate-900 rounded-xs" />
                <div className="h-2 w-8 bg-slate-900 rounded-xs" />
                <div className="h-2 w-10 bg-slate-900 rounded-xs" />
              </div>
              {/* Main Feed */}
              <div className="flex-1 flex flex-col gap-1.5 pt-1">
                <div className="p-1 rounded-xs bg-slate-900 border border-white/5 flex flex-col gap-1">
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan/20 border border-neon-cyan/40" />
                    <span className="text-[6px] text-slate-400">suraj_dev</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-xs w-full" />
                  <div className="h-1 bg-slate-880 rounded-xs w-3/4" />
                </div>
                {/* Code panel snippet */}
                <div className="bg-slate-900/60 p-1 border border-white/5 rounded-xs">
                  <span className="text-neon-green">const</span> <span className="text-white">user</span> = <span className="text-neon-cyan">fetchDeveloper</span>();
                </div>
              </div>
            </div>
          </div>
        );
      case "stream":
        return (
          <div className="w-full h-full bg-slate-950 p-2 flex flex-col gap-1.5 overflow-hidden relative">
            {/* Video Player Area */}
            <div className="flex-1 bg-slate-900 rounded border border-white/5 flex items-center justify-center relative group">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-md">
                <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-purple-400 ml-0.5" />
              </div>
              {/* Streaming Overlay */}
              <div className="absolute bottom-1.5 left-1.5 bg-rose-500 text-[6px] font-bold text-white px-1 py-0.5 rounded-xs animate-pulse">
                LIVE
              </div>
            </div>
            {/* Metadata */}
            <div className="flex justify-between items-center px-0.5">
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-slate-200">Tech Stream Room #04</span>
                <span className="text-[6px] text-slate-500 font-mono">1.2K Viewers</span>
              </div>
              <div className="w-6 h-3 bg-purple-500/10 border border-purple-500/35 rounded-full" />
            </div>
          </div>
        );
      case "tasks":
        return (
          <div className="w-full h-full bg-slate-950 p-2 flex flex-col gap-2 overflow-hidden">
            {/* Task columns */}
            <div className="grid grid-cols-3 gap-1.5 h-full">
              {/* Backlog Column */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[6px] font-mono font-bold text-slate-500 border-b border-white/5 pb-0.5">TODO</span>
                <div className="bg-slate-900 border border-white/5 p-1 rounded-xs flex flex-col gap-1">
                  <div className="h-1 bg-slate-800 rounded-xs w-full" />
                  <div className="w-5 h-2 bg-emerald-500/20 border border-emerald-500/40 rounded-xs" />
                </div>
              </div>
              {/* In Progress Column */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[6px] font-mono font-bold text-neon-cyan border-b border-neon-cyan/20 pb-0.5">ACTIVE</span>
                <div className="bg-slate-900/80 border border-neon-cyan/20 p-1 rounded-xs flex flex-col gap-1 shadow-neon-cyan/5">
                  <div className="h-1 bg-slate-800 rounded-xs w-full" />
                  <div className="h-1 bg-slate-800 rounded-xs w-2/3" />
                </div>
              </div>
              {/* Completed Column */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[6px] font-mono font-bold text-neon-green border-b border-neon-green/20 pb-0.5">DONE</span>
                <div className="bg-slate-900 border border-white/5 p-1 rounded-xs flex flex-col gap-1 opacity-70">
                  <div className="h-1 bg-slate-800 rounded-xs w-full" />
                  <div className="w-6 h-2 bg-neon-green/20 border border-neon-green/45 rounded-xs" />
                </div>
              </div>
            </div>
          </div>
        );
      case "store":
        return (
          <div className="w-full h-full bg-slate-950 p-2 flex flex-col gap-2 overflow-hidden">
            {/* Hero promo Banner */}
            <div className="h-8 bg-gradient-to-r from-amber-500/20 to-rose-500/5 rounded border border-white/5 flex items-center justify-between px-2">
              <span className="text-[7px] text-amber-300 font-bold">CYBER MIDNIGHT SALE</span>
              <span className="text-[5px] text-white/50 font-mono">CODE: CYBER90</span>
            </div>
            {/* Product card rows */}
            <div className="grid grid-cols-2 gap-1.5">
              <div className="bg-slate-900 border border-white/5 p-1 rounded flex flex-col gap-1">
                <div className="h-10 bg-slate-950 border border-white/5 rounded-xs flex items-center justify-center">
                  <div className="w-4 h-4 bg-amber-500/10 border border-amber-500/30 rounded" />
                </div>
                <div className="h-1 bg-slate-800 rounded-xs w-full" />
                <div className="flex justify-between items-center text-[5px] text-slate-400 font-mono">
                  <span>$299.99</span>
                  <span className="text-neon-cyan">BUY</span>
                </div>
              </div>
              <div className="bg-slate-900 border border-white/5 p-1 rounded flex flex-col gap-1">
                <div className="h-10 bg-slate-950 border border-white/5 rounded-xs flex items-center justify-center">
                  <div className="w-4 h-4 bg-rose-500/10 border border-rose-500/30 rounded" />
                </div>
                <div className="h-1 bg-slate-800 rounded-xs w-full" />
                <div className="flex justify-between items-center text-[5px] text-slate-400 font-mono">
                  <span>$180.00</span>
                  <span className="text-neon-cyan">BUY</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="glass-panel-neon-cyan p-6 md:p-8 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between h-full">
      {/* Title & Carousel Controls Header */}
      <div className="flex items-center justify-between mb-6 select-none shrink-0">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-neon-cyan font-mono text-xs tracking-widest font-bold">
            // PROJECTS
          </span>
          <div className="flex-1 h-px bg-linear-to-r from-neon-cyan/20 to-transparent mr-4" />
        </div>

        {/* Carousel buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 transition-all cursor-pointer ${
              currentIndex === 0
                ? "opacity-35 cursor-not-allowed"
                : "hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= projects.length - 2} // Fit 2 projects on desktop grid
            className={`w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 transition-all cursor-pointer ${
              currentIndex >= projects.length - 2
                ? "opacity-35 cursor-not-allowed"
                : "hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10"
            }`}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Slider Viewport */}
      <div className="overflow-hidden flex-1 py-1" ref={sliderRef}>
        <motion.div
          animate={{ x: `-${currentIndex * (100 / 2)}%` }} // Scroll 50% width step per index on desktop
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
          className="flex gap-4 md:gap-5"
          style={{ width: "200%" }} // Fits cards
        >
          {projects.map((project, index) => {
            const isHovered = hoveredCard === index;
            const isTilted = tilt.activeId === project.id;
            
            return (
              <div
                key={project.id}
                style={{ width: "25%" }} // 4 cards total inside 200% slider width = 2 cards visible side by side (each 50% of viewport)
                className="flex-shrink-0"
              >
                <motion.div
                  onMouseMove={(e) => handleMouseMove(e, project.id)}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => {
                    setHoveredCard(null);
                    handleMouseLeave();
                  }}
                  style={{
                    transform: isTilted
                      ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                      : "perspective(800px) rotateX(0deg) rotateY(0deg)",
                    transition: isTilted ? "none" : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
                    boxShadow: isHovered ? `0 0 25px ${project.glow}` : "none",
                    borderColor: isHovered ? "rgba(0, 234, 255, 0.3)" : "rgba(255, 255, 255, 0.05)",
                  }}
                  className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col gap-4 relative overflow-hidden transition-colors duration-300 group cursor-pointer"
                >
                  {/* Backdrop glowing gradient */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-tr"
                    style={{ backgroundImage: `radial-gradient(circle at 50% 50%, ${project.glow} 0%, transparent 80%)` }}
                  />

                  {/* Top Header Section */}
                  <div className="flex justify-between items-start select-none">
                    <span className="font-mono text-[10px] text-neon-cyan px-2 py-0.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/25 uppercase tracking-wider">
                      {project.tag}
                    </span>
                    <div className="flex gap-2 text-slate-500 group-hover:text-slate-300 transition-colors">
                      <FaGithub className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
                      <div className="w-6 h-6 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 group-hover:text-neon-cyan group-hover:border-neon-cyan/40 transition-all duration-300">
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>

                  {/* Screenshot Mockup Container */}
                  <div className="h-32 rounded-lg bg-slate-950 border border-white/5 overflow-hidden transition-all duration-300 group-hover:border-neon-cyan/20 group-hover:scale-[1.02]">
                    {renderMockup(project.mockupType)}
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-white font-mono tracking-tight group-hover:text-neon-cyan transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Progress Bar Indicator at bottom */}
      <div className="mt-8 relative w-full h-1 bg-slate-950 rounded-full overflow-hidden shrink-0">
        <motion.div
          className="absolute top-0 bottom-0 bg-neon-cyan shadow-[0_0_10px_#00eaff] h-full"
          initial={{ left: "0%", width: "50%" }}
          animate={{
            left: `${(currentIndex / (projects.length - 2)) * 50}%`,
            width: "50%",
          }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        />
      </div>
    </div>
  );
}
