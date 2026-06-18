"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// Dynamic import with SSR disabled to prevent server-side hydration mismatches
const HologramGlobeInner = dynamic(() => import("./HologramGlobeInner"), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

// Beautiful SVG/CSS hologram globe fallback while WebGL mounts or on unsupported browsers
function GlobeFallback() {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]">
      {/* Projector Base */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-48 h-8 flex flex-col items-center">
        <div className="w-40 h-6 rounded-full border border-neon-cyan/35 bg-neon-cyan/10 blur-[1px] shadow-[0_0_15px_rgba(0,234,255,0.4)] animate-pulse" />
        <div className="w-28 h-4 rounded-full border border-neon-green/30 bg-neon-green/5 -mt-4 blur-[2px]" />
      </div>

      {/* Cyber Rotating Globe Placeholder */}
      <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
        {/* Outer orbital rings (CSS spinner) */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-neon-cyan/40 animate-spin-slow" />
        <div className="absolute inset-2 rounded-full border border-double border-neon-green/30 animate-spin-reverse" />
        
        {/* Sphere Core Grid */}
        <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border border-neon-cyan/20 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-neon-cyan/5 to-transparent flex items-center justify-center relative overflow-hidden animate-pulse">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <Loader2 className="w-8 h-8 text-neon-cyan/40 animate-spin" />
        </div>

        {/* Ambient projection rays */}
        <div className="absolute -bottom-8 w-32 h-20 bg-gradient-to-t from-neon-cyan/10 to-transparent clip-path-cone" />
      </div>
    </div>
  );
}

export default function HologramGlobe() {
  return (
    <div className="w-full h-full relative">
      <HologramGlobeInner />
    </div>
  );
}
