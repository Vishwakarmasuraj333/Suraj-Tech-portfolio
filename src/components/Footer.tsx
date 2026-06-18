"use client";

import { useEffect, useState } from "react";
import { Mail, Cpu } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const [latency, setLatency] = useState(24);

  useEffect(() => {
    // Simulate real-time digital latency changes
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 12) + 15);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full border-t border-white/5 bg-black/30 backdrop-blur-md py-6 px-4 md:px-8 mt-auto select-none shrink-0 font-mono text-[10px] text-slate-500">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 items-center justify-between">
        
        {/* Left side copyright */}
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-neon-cyan opacity-80 animate-pulse" />
          <span>
            © {new Date().getFullYear()} SURAJ TECH. ALL RIGHTS RESERVED.
          </span>
        </div>

        {/* Middle telemetry statistics */}
        <div className="hidden md:flex items-center gap-4 text-slate-600">
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-neon-green" />
            SECURE LINK: ACTIVE
          </span>
          <span>//</span>
          <span>NODE: V20.10.0</span>
          <span>//</span>
          <span className="text-neon-cyan opacity-85">
            PING: {latency}ms
          </span>
        </div>

        {/* Right side quick social links */}
        <div className="flex items-center gap-4 text-slate-400">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-cyan transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-cyan transition-colors"
          >
            <FaLinkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-cyan transition-colors"
          >
            <FaTwitter className="w-3.5 h-3.5" />
          </a>
          <a
            href="mailto:contact@surajtech.dev"
            className="hover:text-neon-cyan transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
        </div>
        
      </div>
    </footer>
  );
}
