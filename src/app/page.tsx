"use client";

import { useState } from "react";
import { Mail, ArrowRight, FileText, Sparkles, MessageSquare } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { motion, Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import HologramGlobe from "@/components/HologramGlobe";
import StatsDashboard from "@/components/StatsDashboard";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const testimonials = [
  {
    quote: "Suraj delivered our high-performance dashboard ahead of schedule. The animations are fluid, and code architecture is top-tier.",
    author: "Alex Rivera",
    role: "CTO, CyberNet Systems",
  },
  {
    quote: "Stellar code quality. He has a rare eye for both futuristic UX aesthetics and database optimization. A total professional.",
    author: "Elena Markova",
    role: "Product Director, Quantum SaaS",
  },
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 15 } },
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full relative">
      {/* Sticky Top Header Navigation */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Container Workspace */}
      <main className="flex-1 flex flex-col gap-12 px-4 md:px-8 py-8 max-w-7xl mx-auto w-full">
        
        {/* ================= HERO SECTION ================= */}
        <section id="home" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh] lg:min-h-0 pt-4">
          
          {/* Left Column: Bio & Title */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col gap-6 justify-center"
          >
            {/* Full Stack Badge */}
            <motion.div
              variants={fadeInUp}
              className="self-start flex items-center gap-2 px-3 py-1.5 rounded-full border border-neon-green/30 bg-neon-green/5 text-neon-green font-mono text-[10px] uppercase tracking-widest shadow-sm shadow-neon-green/10 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              FULL STACK DEVELOPER
            </motion.div>

            {/* Title heading */}
            <motion.div variants={fadeInUp} className="flex flex-col gap-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white font-sans select-none">
                Build. <span className="text-neon-green text-glow-green">Code.</span> <br />
                Launch.
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-sm md:text-base text-slate-300 leading-relaxed max-w-md font-sans"
            >
              I build scalable web applications with modern technologies and exceptional user experiences. Focused on clean code and pixel-perfect aesthetics.
            </motion.p>

            {/* Hero CTA buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 items-center mt-2">
              <button
                onClick={() => scrollToSection("projects")}
                className="flex items-center gap-2 px-5 py-3 bg-neon-green text-slate-950 hover:bg-neon-green-glow font-mono text-xs font-bold rounded-lg shadow-md shadow-neon-green/20 hover:shadow-neon-green/40 hover:scale-102 transition-all duration-300 cursor-pointer"
              >
                <span>&lt;/&gt; Projects</span>
              </button>
              <a
                href="/cv.pdf"
                download
                className="flex items-center gap-2 px-5 py-3 glass-panel border border-white/10 hover:border-white/20 text-slate-200 hover:text-white font-mono text-xs rounded-lg transition-all duration-300 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-neon-cyan" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social Icons Strip */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-1.5 bg-slate-950/60 border border-white/5 p-1 rounded-full w-fit mt-4 select-none"
            >
              {[
                { icon: FaGithub, url: "https://github.com", name: "GitHub" },
                { icon: FaLinkedin, url: "https://linkedin.com", name: "LinkedIn" },
                { icon: FaTwitter, url: "https://twitter.com", name: "Twitter" },
                { icon: Mail, url: "mailto:contact@surajtech.dev", name: "Email" },
              ].map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-neon-cyan hover:bg-white/5 transition-all duration-300 cursor-pointer"
                    title={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Center Column: 3D Hologram Globe */}
          <div className="lg:col-span-5 h-[340px] md:h-[440px] relative flex items-center justify-center select-none overflow-visible">
            {/* Hologram rings background animation */}
            <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-neon-cyan/5 animate-spin-slow pointer-events-none" />
            <div className="absolute w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full border border-dashed border-neon-green/5 animate-spin-reverse pointer-events-none" />

            {/* The 3D rotating globe canvas wrapper */}
            <div className="w-full h-full relative z-10">
              <HologramGlobe />
            </div>

            {/* Floating code panel 1: Top Left */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-12 left-4 md:left-8 glass-panel p-2.5 rounded-lg border border-neon-cyan/15 pointer-events-none text-glow-cyan z-20 shadow-lg"
            >
              <pre className="font-mono text-[7px] text-neon-cyan leading-tight select-none">
                {`interface Dev {
  name: "Suraj";
  role: "FullStack";
  status: "CODING";
}`}
              </pre>
            </motion.div>

            {/* Floating code panel 2: Bottom Right */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-16 right-4 md:right-8 glass-panel p-2.5 rounded-lg border border-neon-green/15 pointer-events-none text-glow-green z-20 shadow-lg"
            >
              <pre className="font-mono text-[7px] text-neon-green leading-tight select-none">
                {`const api = new Route();
api.post("/deploy", () => {
  return launch();
});`}
              </pre>
            </motion.div>
          </div>

          {/* Right Column: Stats Panel */}
          <div id="about" className="lg:col-span-3 flex flex-col gap-6 justify-center">
            <StatsDashboard />
          </div>

        </section>

        {/* ================= BOTTOM GRID (SKILLS & PROJECTS) ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-8 border-t border-white/5">
          
          {/* Left panel: Skills */}
          <div id="skills" className="lg:col-span-5 h-full">
            <SkillsSection />
          </div>

          {/* Right panel: Projects Slider */}
          <div id="projects" className="lg:col-span-7 h-full">
            <ProjectsSection />
          </div>

        </section>

        {/* ================= CLIENT TESTIMONIALS SECTION ================= */}
        <section id="testimonials" className="w-full pt-8 border-t border-white/5 select-none">
          <div className="flex items-center gap-2 mb-6 select-none">
            <span className="text-neon-cyan font-mono text-xs tracking-widest font-bold">
              // CLIENT TRANSMISSIONS
            </span>
            <div className="flex-1 h-px bg-linear-to-r from-neon-cyan/20 to-transparent" />
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-neon-cyan/10 border border-neon-cyan/35 flex items-center justify-center text-neon-cyan shadow-sm shadow-neon-cyan/25 shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <p className="text-sm text-slate-200 italic font-sans">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <span className="font-mono text-xs text-neon-green font-bold">
                  {testimonials[activeTestimonial].author} —{" "}
                  <span className="text-slate-400 font-normal">
                    {testimonials[activeTestimonial].role}
                  </span>
                </span>
              </div>
            </div>

            {/* Testimonials Paginate controller */}
            <div className="flex items-center gap-2 shrink-0">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-3.5 h-3.5 rounded-full border transition-all cursor-pointer ${
                    activeTestimonial === i
                      ? "bg-neon-cyan border-neon-cyan shadow-[0_0_8px_#00eaff]"
                      : "border-white/10 hover:border-neon-cyan/35"
                  }`}
                  aria-label={`Show testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ================= CALL TO ACTION SECTION ================= */}
        <section id="contact" className="w-full pt-8 border-t border-white/5">
          <CTASection />
        </section>

      </main>

      {/* Cybernetic Footer */}
      <Footer />
    </div>
  );
}
