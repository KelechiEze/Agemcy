import React, { useState } from "react";
import { X, ArrowRight, ArrowLeft, Layers, Landmark, Sparkles } from "lucide-react";

interface WorksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorksDrawer: React.FC<WorksDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [activeIndex, setActiveIndex] = useState(0);

  const works = [
    {
      id: "01",
      title: "INFLECTION INFLATE",
      client: "Air-Lab Arts",
      role: "3D Art & Identity",
      year: "2026",
      stats: [
        { label: "Inflation Spec", value: "98.4% air" },
        { label: "Physical Height", value: "8.4 meters" },
        { label: "Fabrication Span", value: "12 Days" },
      ],
      description: "An interactive, massive inflatable sculpture art exhibition housed in Jakarta. Focused on soft-body tactile response and high-gloss polymer structures that catch ambient light precisely, mirroring the tactile essence of modern designer apparel.",
      tint: "text-amber-400",
      accentBg: "bg-amber-400/10 border-amber-400/20",
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      colorTheme: "#E5B80B",
    },
    {
      id: "02",
      title: "NEO-GRAVITY SYSTEM",
      client: "Antigravity Corp",
      role: "Branding & Digital Experience",
      year: "2025",
      stats: [
        { label: "Web Core Vitals", value: "99/100" },
        { label: "Interactive Modules", value: "14 canvas systems" },
        { label: "Digital Sales Velocity", value: "+210%" },
      ],
      description: "Crafting a bespoke digital showroom for high-fashion space gear. Designed to represent absolute weightlessness, featuring fully client-side physics engines, beautiful custom typography pairing, and a Swiss-modern aesthetic grid layout.",
      tint: "text-red-500",
      accentBg: "bg-red-500/10 border-red-500/20",
      icon: <Layers className="w-5 h-5 text-red-500" />,
      colorTheme: "#EF4444",
    },
    {
      id: "03",
      title: "CONCENTRIC SOUND",
      client: "Acoustic-X Studios",
      role: "Acoustic Architecture",
      year: "2025",
      stats: [
        { label: "Symmetric Nodes", value: "128 audio nodes" },
        { label: "User Immersion Index", value: "9.8/10" },
        { label: "Reverberation Ratio", value: "-45%" },
      ],
      description: "Identity and spatial design for a contemporary sound bath gallery in London. Merging physical soundproof structures with beautiful, dark-ambient generative layouts that respond dynamically to human motion and micro-vibrations.",
      tint: "text-indigo-400",
      accentBg: "bg-indigo-400/10 border-indigo-400/20",
      icon: <Landmark className="w-5 h-5 text-indigo-400" />,
      colorTheme: "#818CF8",
    },
  ];

  const currentWork = works[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % works.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + works.length) % works.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-6 md:p-12 xl:p-16 text-white overflow-y-auto duration-300">
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-zinc-900">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5B80B] animate-pulse"></span>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            RAMA® PORTFOLIO CASES
          </span>
        </div>
        <button
          onClick={onClose}
          className="border border-zinc-800 p-2.5 md:p-3 rounded-full hover:bg-zinc-900 hover:border-zinc-700 hover:text-[#E5B80B] transition-all cursor-pointer group flex items-center gap-2 text-xs font-mono"
        >
          <span>CLOSE CASES</span>
          <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      {/* Grid of the Active Work */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 my-auto py-12">
        {/* Left column: Visual Showcase & Title */}
        <div className="flex flex-col justify-between space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-zinc-500 font-mono text-sm tracking-wider">{currentWork.id} // ACTIVE STUDY</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${currentWork.accentBg}`}>
                {currentWork.role}
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl xl:text-7xl font-bold tracking-tight mb-4">
              {currentWork.title}
            </h2>
          </div>

          {/* Luxury abstract representation / interactive container */}
          <div className="w-full aspect-[16/10] bg-zinc-950 border border-zinc-900 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group hover:border-zinc-700 transition-all duration-500">
            {/* Ambient glows behind */}
            <div
              className="absolute -top-[50%] -right-[50%] w-96 h-96 rounded-full opacity-10 filter blur-[100px] transition-transform duration-[2000ms] group-hover:scale-125"
              style={{ backgroundColor: currentWork.colorTheme }}
            ></div>

            <div className="flex justify-between items-start z-10">
              <div className="p-3 bg-zinc-900 rounded-2xl border border-zinc-800/80">
                {currentWork.icon}
              </div>
              <span className="text-zinc-600 font-mono text-xs">{currentWork.year}</span>
            </div>

            <div className="z-10 mt-6">
              <p className="text-xs text-zinc-500 uppercase font-mono mb-3 tracking-widest">// REVENUE & VISIBILITY METRICS</p>
              <div className="grid grid-cols-3 gap-4">
                {currentWork.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="border-l border-zinc-805 pl-3 py-1 bg-zinc-900/40 rounded-r-md">
                    <p className="text-[10px] text-zinc-500 font-mono truncate">{stat.label}</p>
                    <p className="text-sm md:text-base font-bold text-white tracking-tight mt-0.5">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none"></div>
          </div>
        </div>

        {/* Right column: Specs, description & slider controls */}
        <div className="flex flex-col justify-between space-y-8 lg:pl-8">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 pb-6 border-b border-zinc-900">
              <div>
                <p className="text-zinc-600 text-xs font-mono uppercase tracking-wider">CLIENT</p>
                <p className="text-sm text-zinc-300 font-medium mt-1">{currentWork.client}</p>
              </div>
              <div>
                <p className="text-zinc-600 text-xs font-mono uppercase tracking-wider">TIMELINE</p>
                <p className="text-sm text-zinc-300 font-medium mt-1">Full Delivery — {currentWork.year}</p>
              </div>
            </div>

            <div>
              <p className="text-zinc-600 text-xs font-mono uppercase tracking-wider mb-2">// INTENT & EXECUTION</p>
              <p className="text-zinc-300 text-base md:text-lg leading-relaxed font-sans font-light">
                {currentWork.description}
              </p>
            </div>

            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl">
              <p className="text-zinc-500 text-xs font-mono flex items-center gap-2 mb-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                CREATIVE AUDIT IN PROGRESS
              </p>
              <p className="text-zinc-400 text-xs font-sans leading-normal">
                This project achieved an award for innovative design at the International Web Craft & Technology awards in {currentWork.year}.
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-zinc-900">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
              <span className="text-white font-bold">{currentWork.id}</span>
              <span>/</span>
              <span>0{works.length}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="p-3 border border-zinc-800 rounded-full hover:bg-zinc-900 hover:text-[#E5B80B] transition-all cursor-pointer group"
                aria-label="Previous Project"
              >
                <ArrowLeft className="w-5 h-5 group-active:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 border border-zinc-800 rounded-full hover:bg-zinc-900 hover:text-[#E5B80B] transition-all cursor-pointer group"
                aria-label="Next Project"
              >
                <ArrowRight className="w-5 h-5 group-active:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer info bar */}
      <div className="pt-4 border-t border-zinc-900 flex justify-between text-[11px] text-zinc-600 font-mono">
        <span>© 2026 RAMA AGENT CONSTRUCTOR</span>
        <span className="hover:text-[#E5B80B] cursor-pointer transition-colors">
          REQUEST COMPLETE DECK ↗
        </span>
      </div>
    </div>
  );
};
