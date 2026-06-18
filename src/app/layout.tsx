import type { Metadata } from "next";
import { Space_Grotesk, Orbitron } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import AnimatedBackground from "@/components/AnimatedBackground";
import { ArrowLeft, ArrowRight, RefreshCw, ShieldAlert } from "lucide-react";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Suraj Tech // Cyber Full Stack Developer Portfolio",
  description: "Futuristic 3D developer portfolio showcasing high-performance web applications, modern technology stacks, and interactive experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${orbitron.variable} dark h-full antialiased`}>
      <body className="h-full bg-cyber-bg text-slate-100 selection:bg-neon-cyan/30 selection:text-white font-sans overflow-hidden">
        {/* Custom cursor (desktop only) */}
        <CustomCursor />

        {/* Global animated cyber background */}
        <AnimatedBackground />

        {/* Outer space centering wrapper to create the desktop-browser illusion */}
        <div className="relative z-10 w-full h-full flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8">
          
          {/* Browser Container Frame */}
          <div className="w-full max-w-7xl h-[92vh] md:h-[90vh] rounded-3xl border border-white/10 bg-cyber-dark/40 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden relative">
            
            {/* Top Browser Header / Chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40 backdrop-blur-md select-none shrink-0">
              {/* Mac-style window controls */}
              <div className="flex items-center gap-1.5 w-1/4">
                <span className="w-3 h-3 rounded-full bg-rose-500 shadow-sm cursor-pointer hover:opacity-85 transition-opacity" />
                <span className="w-3 h-3 rounded-full bg-amber-400 shadow-sm cursor-pointer hover:opacity-85 transition-opacity" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm cursor-pointer hover:opacity-85 transition-opacity" />
                
                {/* Browser navigation hints */}
                <div className="hidden sm:flex items-center gap-3 ml-6 text-slate-500">
                  <ArrowLeft className="w-4 h-4 cursor-not-allowed opacity-50" />
                  <ArrowRight className="w-4 h-4 cursor-not-allowed opacity-50" />
                  <RefreshCw className="w-3.5 h-3.5 opacity-55 animate-spin-slow cursor-pointer hover:text-slate-300 transition-colors" />
                </div>
              </div>

              {/* Fake address/search bar */}
              <div className="w-2/4 max-w-md">
                <div className="flex items-center justify-center gap-2 bg-slate-950/80 border border-white/5 px-4 py-1.5 rounded-full text-xs text-slate-400 font-mono tracking-wide shadow-inner select-all">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>https://</span>
                  <span className="text-slate-200 font-semibold">surajtech.dev</span>
                </div>
              </div>

              {/* Status and settings indicator */}
              <div className="flex items-center justify-end gap-3 w-1/4 text-slate-400 font-mono text-xs">
                <div className="hidden sm:flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] text-emerald-400">
                  <span className="w-1 h-1 rounded-full bg-emerald-400" />
                  SECURE
                </div>
                <div className="hidden md:flex items-center gap-1 text-[10px] text-neon-cyan opacity-80">
                  <span>SYS: ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Scrollable Browser Workspace Content */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth flex flex-col relative">
              {children}
            </div>

          </div>
        </div>
      </body>
    </html>
  );
}
