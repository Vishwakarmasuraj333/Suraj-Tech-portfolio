"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download, Code } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const navItems = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Projects", href: "projects" },
  { name: "Testimonials", href: "testimonials" },
  { name: "Contact", href: "contact" },
];

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll detection inside the custom scrollable window
  useEffect(() => {
    const scrollContainer = document.querySelector(".overflow-y-auto");
    if (!scrollContainer) return;

    const handleScroll = () => {
      if (scrollContainer.scrollTop > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-cyber-dark/80 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent py-4 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-neon-green/10 border border-neon-green/30 flex items-center justify-center text-neon-green shadow-neon-green/20 shadow-sm group-hover:shadow-neon-green/50 transition-all duration-300">
            <Code className="w-4 h-4" />
          </div>
          <span className="font-mono font-bold text-lg text-slate-100 tracking-wider">
            Suraj <span className="text-neon-cyan text-glow-cyan">Tech</span>
          </span>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className={`font-mono text-sm tracking-wide transition-colors duration-300 relative py-1 cursor-pointer ${
                activeSection === item.href
                  ? "text-neon-green font-semibold text-glow-green"
                  : "text-slate-400 hover:text-slate-100"
              }`}
            >
              {item.name}
              {activeSection === item.href && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-green shadow-[0_0_10px_#39ff14]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="/cv.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 border border-neon-green/30 hover:border-neon-green rounded-lg text-neon-green hover:bg-neon-green/10 font-mono text-sm tracking-wide shadow-sm hover:shadow-neon-green/40 transition-all duration-300 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-slate-400 hover:text-slate-100 focus:outline-none transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 text-neon-green" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sliding Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-50 w-64 glass-panel border-l border-white/10 flex flex-col p-6 shadow-2xl md:hidden"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono text-sm font-bold text-slate-300">// NAVIGATION</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-100 transition-colors"
              >
                <X className="w-5 h-5 text-neon-green" />
              </button>
            </div>

            <div className="flex flex-col gap-6 flex-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`font-mono text-left text-base tracking-wide transition-colors ${
                    activeSection === item.href
                      ? "text-neon-green font-bold text-glow-green"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  &gt; {item.name}
                </button>
              ))}
            </div>

            {/* Mobile CV Button */}
            <div className="mt-auto pt-6 border-t border-white/5">
              <a
                href="/cv.pdf"
                download
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-neon-green/10 border border-neon-green text-neon-green hover:bg-neon-green/20 rounded-lg font-mono text-sm shadow-neon-green/20 shadow-md transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
