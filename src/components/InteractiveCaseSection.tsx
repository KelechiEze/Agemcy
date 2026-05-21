import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ArrowRight, Laptop } from "lucide-react";

interface CaseStudy {
  id: string;
  name: string;
  subtitle: string;
  title: string;
  year: string;
  duration: string;
  services: string[];
  themeColor: string;
  accentColor: string; // Tailwind color hex or class
  glassGlow: string;   // Shadow glow e.g. rgba(59,130,246,0.3)
}

export const InteractiveCaseSection: React.FC = () => {
  const [activeCase, setActiveCase] = useState<"kresna" | "pandawa" | "sadewa">("kresna");
  const [progress, setProgress] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef(0);
  const scrollAccumulator = useRef(0);
  const touchStartY = useRef(0);

  const cases: Record<string, CaseStudy> = {
    kresna: {
      id: "01",
      name: "KRESNA",
      subtitle: "Enterprise AI Identity",
      title: "Designing a clear AI platform brand identity for Kresna",
      year: "2023",
      duration: "5 Weeks",
      services: ["Branding", "Website", "3D"],
      themeColor: "#E5B80B", // Signature Rama yellow
      accentColor: "#3B82F6", // Blue
      glassGlow: "rgba(59,130,246,0.2)",
    },
    pandawa: {
      id: "02",
      name: "PANDAWA",
      subtitle: "Editorial Language Node",
      title: "Positioning Pandawa's brand beyond generic AI writers",
      year: "2024",
      duration: "2 Months",
      services: ["Branding", "Web UI", "Copy"],
      themeColor: "#E5B80B",
      accentColor: "#EA580C", // Orange-Red
      glassGlow: "rgba(234,88,12,0.25)",
    },
    sadewa: {
      id: "03",
      name: "SADEWA",
      subtitle: "Autonomous Agent Cockpit",
      title: "Building a confident digital presence for Sadewa",
      year: "2025",
      duration: "8 Weeks",
      services: ["Branding", "Website", "3D Dev"],
      themeColor: "#E5B80B",
      accentColor: "#10B981", // Emerald Green
      glassGlow: "rgba(16,185,129,0.25)",
    },
  };

  const caseKeys = ["kresna", "pandawa", "sadewa"] as const;

  const scrollTicksRef = useRef(0);
  const scrollDirectionRef = useRef<"down" | "up" | null>(null);

  // Switch index helper
  const navigateCase = (direction: "forward" | "backward") => {
    const currentIndex = caseKeys.indexOf(activeCase);
    if (direction === "forward" && currentIndex < caseKeys.length - 1) {
      setActiveCase(caseKeys[currentIndex + 1]);
    } else if (direction === "backward" && currentIndex > 0) {
      setActiveCase(caseKeys[currentIndex - 1]);
    }
  };

  // Modern Wheel & Swipe Gesture Handler with literal double-scroll requirement (2 full consecutive wheel notches)
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      
      const isScrollingDown = e.deltaY > 0;
      const isScrollingUp = e.deltaY < 0;
      if (!isScrollingDown && !isScrollingUp) return;

      const currentDir = isScrollingDown ? "down" : "up";

      // Smart Release Lock: Intercept ONLY when there are active items left to scroll through.
      const shouldIntercept = (activeCase === "kresna" && isScrollingDown) ||
                              (activeCase === "pandawa") ||
                              (activeCase === "sadewa" && isScrollingUp);

      if (shouldIntercept) {
        if (e.cancelable) {
          e.preventDefault();
        }

        // Reset scroll tick tracker if they change direction instantly
        if (scrollDirectionRef.current !== currentDir) {
          scrollTicksRef.current = 0;
          scrollDirectionRef.current = currentDir;
        }

        // Limit discrete triggers to once every 500ms to allow a distinct physical "two scroll" gesture action
        if (now - lastScrollTime.current > 500) {
          scrollTicksRef.current += 1;
          lastScrollTime.current = now;

          // Require EXACTLY 2 distinct intentional scrolls of the same direction to navigate
          if (scrollTicksRef.current >= 2) {
            navigateCase(isScrollingDown ? "forward" : "backward");
            scrollTicksRef.current = 0;
          } else {
            // Give a temporary subtle visual feedback cue like vibrating progress or high-contrast indication
            setProgress((prev) => Math.min(prev + 20, 95));
          }
        }
      } else {
        // Reset counters when scrolling outside active boundaries
        scrollTicksRef.current = 0;
        scrollDirectionRef.current = null;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartY.current - currentY; // positive = swipe up = scroll down
      const now = Date.now();

      const isScrollingDown = deltaY > 25;
      const isScrollingUp = deltaY < -25;
      if (!isScrollingDown && !isScrollingUp) return;

      const currentDir = isScrollingDown ? "down" : "up";

      const shouldIntercept = (activeCase === "kresna" && isScrollingDown) ||
                              (activeCase === "pandawa") ||
                              (activeCase === "sadewa" && isScrollingUp);

      if (shouldIntercept) {
        if (e.cancelable) {
          e.preventDefault();
        }

        if (scrollDirectionRef.current !== currentDir) {
          scrollTicksRef.current = 0;
          scrollDirectionRef.current = currentDir;
        }

        if (now - lastScrollTime.current > 500) {
          scrollTicksRef.current += 1;
          lastScrollTime.current = now;
          touchStartY.current = currentY; // update base coordinate for next discrete burst

          if (scrollTicksRef.current >= 2) {
            navigateCase(isScrollingDown ? "forward" : "backward");
            scrollTicksRef.current = 0;
          } else {
            setProgress((prev) => Math.min(prev + 20, 95));
          }
        }
      } else {
        scrollTicksRef.current = 0;
        scrollDirectionRef.current = null;
      }
    };

    element.addEventListener("wheel", handleWheel, { passive: false });
    element.addEventListener("touchstart", handleTouchStart, { passive: true });
    element.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      element.removeEventListener("wheel", handleWheel);
      element.removeEventListener("touchstart", handleTouchStart);
      element.removeEventListener("touchmove", handleTouchMove);
    };
  }, [activeCase]);

  // Autoplay or progress visual styling updates
  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1.2 : 100));
    }, 40);
    return () => clearInterval(interval);
  }, [activeCase]);

  const handleSelect = (key: "kresna" | "pandawa" | "sadewa") => {
    setActiveCase(key);
    scrollTicksRef.current = 0;
    scrollDirectionRef.current = null;
  };

  const current = cases[activeCase];
  const activeIndex = caseKeys.indexOf(activeCase);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black text-white grid grid-cols-1 lg:grid-cols-12 border-b border-zinc-900 overflow-hidden select-none"
    >
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none"></div>

      {/* LEFT CONTAINER: THE DETAILS & METADATA COLUMN */}
      <div className="lg:col-span-5 xl:col-span-4 border-r border-zinc-900 p-6 sm:p-10 md:p-12 xl:p-16 flex flex-col justify-between relative z-10 bg-[#070708]">
        
        {/* Subtle dynamic background ambient glow reflecting the current brand theme color */}
        <div 
          className="absolute top-1/4 left-0 w-80 h-80 rounded-full opacity-[0.04] filter blur-[125px] pointer-events-none transition-all duration-1000"
          style={{ backgroundColor: current.accentColor }}
        ></div>

        {/* Brand Navigation Switcher */}
        <div className="flex justify-between items-start pb-8">
          
          <div className="flex flex-col space-y-2 text-left">
            {caseKeys.map((key) => {
              const isActive = activeCase === key;
              return (
                <button
                  key={key}
                  onClick={() => handleSelect(key)}
                  className="flex items-center gap-2 text-left group transition-all"
                >
                  {/* Signature Yellow active bar indicator */}
                  <div 
                    className={`h-[12px] rounded-sm bg-[#E5B80B] transition-all duration-300 ${
                      isActive ? "w-3.5 opacity-100" : "w-0 opacity-0 group-hover:w-1 group-hover:opacity-50"
                    }`}
                  ></div>
                  <span 
                    className={`text-[13px] tracking-[0.2em] font-extrabold uppercase transition-all ${
                      isActive ? "text-white scale-100 font-black" : "text-zinc-500 hover:text-zinc-350 scale-[0.97]"
                    }`}
                  >
                    {key}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => alert("Launching brand solutions archive. View active node logs.")}
            className="flex items-center gap-1 text-xs font-semibold text-[#E5B80B] hover:text-white font-sans tracking-wide transition-colors group cursor-pointer"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

        {/* Dynamic Project Content Box with elegant fade-ins */}
        <div className="my-10 space-y-10 relative min-h-[360px] flex flex-col justify-center">
          
          {caseKeys.map((key) => {
            const isSelected = activeCase === key;
            const project = cases[key];
            if (!isSelected) return null;

            return (
              <div 
                key={key}
                className="space-y-10 animate-fade-in text-left transition-all duration-500"
              >
                {/* Logo Brand Title */}
                <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-0.5 animate-slide-up">
                    <span className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                      <span className="text-xl text-[#E5B80B] font-mono font-black">//</span>
                      {project.name}
                    </span>
                    <span className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">{project.subtitle}</span>
                  </div>
                </div>

                {/* Main Headline */}
                <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-zinc-100 leading-[1.15] font-sans">
                  {project.title}
                </h2>

                {/* Styled specifications with cursive tags */}
                <div className="border-t border-zinc-900 pt-6 space-y-4">
                  
                  {/* Year info row */}
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-900/60">
                    <span 
                      className="text-xl text-[#E5B80B] italic font-light lowercase" 
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Year
                    </span>
                    <span className="text-sm font-semibold tracking-wide font-mono text-zinc-400">{project.year}</span>
                  </div>

                  {/* Duration row */}
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-900/60">
                    <span 
                      className="text-xl text-[#E5B80B] italic font-light lowercase" 
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Timeline
                    </span>
                    <span className="text-sm font-semibold tracking-wide font-mono text-zinc-400">{project.duration}</span>
                  </div>

                  {/* Services row */}
                  <div className="flex items-center justify-between pb-2">
                    <span 
                      className="text-xl text-[#E5B80B] italic font-light lowercase" 
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Services
                    </span>
                    <div className="flex flex-wrap gap-1.5 justify-end max-w-[200px]">
                      {project.services.map((svc) => (
                        <span
                          key={svc}
                          className="text-[10px] sm:text-xs font-mono tracking-wider px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-900 text-zinc-400 font-semibold"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Call to action element */}
        <div className="pt-4 space-y-4">
          <button
            onClick={() => alert(`Redirecting to live platform environment model for ${current.name}...`)}
            className="w-full bg-black/40 hover:bg-zinc-950/90 border border-zinc-900 hover:border-zinc-800 text-white py-4 px-6 rounded-2xl flex items-center justify-between transition-all group cursor-pointer shadow-lg shadow-black/80"
          >
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase font-mono">Read Case Study</span>
            <span className="p-1 rounded-lg bg-zinc-950 border border-zinc-900 group-hover:bg-zinc-900 transition-all">
              <ArrowRight className="w-4 h-4 text-[#E5B80B] group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>

          {/* Scrolling active notch visualization */}
          <div className="flex items-center justify-between gap-4 mt-2">
            <span className="text-[9px] font-mono tracking-widest text-[#E5B80B] uppercase">
              ACTIVATE {current.name} VIEWPORT
            </span>
            <div className="flex-1 h-[2px] bg-zinc-950 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E5B80B] transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT CONTAINER: THE DECK OF STICKY MOCKUP CARDS */}
      {/* Houses the cards that slide up and stack on top of each other sequential with gorgeous CSS inertia transforms */}
      <div className="lg:col-span-12 xl:lg:col-span-8 lg:col-span-7 bg-[#050506] relative flex items-center justify-center p-4 sm:p-12 md:p-16 xl:p-24 overflow-hidden min-h-[600px] lg:min-h-0">
        
        {/* Colorful dynamic top corner lighting reflecting the brand accent */}
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent transition-all duration-1000 select-none opacity-40"
          style={{ backgroundImage: `radial-gradient(circle at 80% 20%, ${current.accentColor}33, transparent 60%)` }}
        />

        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black index-10 pointer-events-none"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black index-10 pointer-events-none"></div>

        {/* Container that acts as the perspective coordinate system */}
        <div className="relative w-full h-full max-w-[880px] aspect-[16/10] flex items-center justify-center">

          {/* CARD 1: KRESNA COMPUTER BOARD */}
          <div 
            className="absolute inset-0 w-full h-full transition-all duration-[1000ms] cubic-bezier(0.16, 1, 0.3, 1) select-none"
            style={{
              perspective: "1600px",
              transform: `
                rotateY(-14deg) rotateX(10deg) rotateZ(-2.5deg) 
                scale(${activeIndex === 0 ? 1 : activeIndex === 1 ? 0.93 : 0.86}) 
                translateY(${activeIndex === 0 ? "0px" : activeIndex === 1 ? "-20px" : "-40px"})
              `,
              opacity: activeIndex === 0 ? 1 : activeIndex === 1 ? 0.6 : 0.25,
              zIndex: 10,
              filter: `drop-shadow(-40px 60px 80px rgba(0,0,0,0.92))`
            }}
          >
            {/* Elegant Device Bezel wrapper */}
            <div className="w-full h-full bg-[#0d0d0f] rounded-[36px] p-2 sm:p-3 border border-zinc-800 shadow-[0_0_0_2px_rgba(255,255,255,0.02)] overflow-hidden flex flex-col justify-between">
              
              {/* Device Chrome Chrome Header */}
              <div className="flex items-center justify-between px-6 py-3.5 bg-black rounded-t-[24px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-850 border border-zinc-700/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-850 border border-zinc-700/40"></span>
                </div>
                <div className="px-6 py-[3px] bg-zinc-950 rounded-full border border-zinc-900 text-[10px] text-zinc-500 font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                  <span className="font-semibold text-zinc-400">https://</span>
                  <span className="text-[#3B82F6]">kresna.rama.systems</span>
                </div>
                <Laptop className="w-4 h-4 text-zinc-600" />
              </div>

              {/* Inside Monitor Board */}
              <div className="flex-1 bg-white text-zinc-900 rounded-[22px] overflow-hidden p-3.5 sm:p-6 md:p-10 flex flex-col justify-between relative font-sans">
                
                {/* Navbar mockup */}
                <div className="flex justify-between items-center pb-4 border-b border-zinc-100">
                  <div className="flex items-center gap-2 font-black text-black">
                    <div className="w-5 h-5 bg-blue-600 rounded-lg flex items-center justify-center text-white text-[10px] font-mono">K</div>
                    <span className="text-sm font-bold tracking-tight">Kresna AI</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-5 text-[9px] text-zinc-500 font-semibold uppercase tracking-wider">
                    <span className="text-zinc-900 font-bold">Solutions</span>
                    <span>Pricing</span>
                    <span>Documentation</span>
                  </div>
                  <button className="px-3 py-1.5 bg-zinc-900 text-white font-bold text-[9px] rounded-full">
                    Try Free
                  </button>
                </div>

                {/* Dashboard layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1">
                  
                  {/* Info details text inside mockup */}
                  <div className="md:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-1 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-0.5 font-mono text-[8px] text-blue-750 font-bold">
                      <span>Live Revenue Engine</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950 leading-tight">
                      Automate CRM <br />
                      <span className="text-blue-600">and Deal Tracking.</span>
                    </h3>

                    <p className="text-zinc-500 text-[10px] leading-relaxed max-w-[240px]">
                      Kresna integrates directly with sales records to write custom replies, sync deal milestones, and coordinate agent action.
                    </p>

                    <div className="space-y-1">
                      {[
                        "Sync CRM metrics instantly",
                        "Automate outreach records"
                      ].map(str => (
                        <div key={str} className="flex items-center gap-1 text-[9px] font-medium text-zinc-650">
                          <span className="text-emerald-500 font-bold">✓</span>
                          <span>{str}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right side graphical composition with 3 layered images */}
                  <div className="md:col-span-6 h-full relative flex items-center justify-center min-h-[190px]">
                    
                    {/* Extra Image 1: Behind left */}
                    <div className="absolute w-[95px] h-[120px] rounded-2xl overflow-hidden shadow-lg bg-zinc-100 border border-zinc-200/40 transform -translate-x-12 -translate-y-4 -rotate-6 brightness-90 transition-transform duration-700 hover:rotate-3">
                      <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=350&auto=format&fit=crop"
                        alt="Kresna Director Assistant"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Main Image Center */}
                    <div className="relative z-10 w-[125px] h-[155px] rounded-2xl overflow-hidden shadow-2xl bg-zinc-150 border border-zinc-350 transform transition-transform duration-700 hover:scale-105">
                      <img 
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
                        alt="Kresna Director"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Extra Image 2: Behind right */}
                    <div className="absolute w-[95px] h-[120px] rounded-2xl overflow-hidden shadow-lg bg-zinc-100 border border-zinc-200/40 transform translate-x-12 translate-y-6 rotate-12 brightness-[0.85] transition-transform duration-700 hover:rotate-0">
                      <img 
                        src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=350&auto=format&fit=crop"
                        alt="Kresna Workspace Analytics"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="absolute -top-1 -left-10 z-20 bg-blue-600/95 backdrop-blur-md p-2 rounded-xl text-white shadow-xl w-[100px] text-left transform -rotate-3">
                      <span className="text-[7.5px] font-bold block leading-tight">100+ prospects synced.</span>
                    </div>

                    <div className="absolute -bottom-1 -right-4 z-20 bg-white border border-zinc-205 py-1 px-2 rounded-lg text-left shadow-md">
                      <span className="text-[7px] text-zinc-800 font-extrabold block">"saved 10+ hrs!"</span>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* CARD 2: PANDAWA REVELATION DECK - Slides up beautifully covering Kresna */}
          <div 
            className="absolute inset-0 w-full h-full transition-all duration-[1000ms] cubic-bezier(0.16, 1, 0.3, 1) select-none"
            style={{
              perspective: "1600px",
              transform: `
                rotateY(-12deg) rotateX(8deg) rotateZ(-1.5deg) 
                scale(${activeIndex === 1 ? 1 : activeIndex === 2 ? 0.94 : 0.88}) 
                translateY(${activeIndex === 1 ? "0px" : activeIndex === 2 ? "-15px" : "110%"})
              `,
              opacity: activeIndex === 1 ? 1 : activeIndex === 2 ? 0.65 : 0.0,
              zIndex: 20,
              filter: `drop-shadow(-40px 60px 80px rgba(0,0,0,0.92))`
            }}
          >
            {/* Elegant Device Bezel wrapper */}
            <div className="w-full h-full bg-[#0d0d0f] rounded-[36px] p-2 sm:p-3 border border-zinc-800 shadow-[0_0_0_2px_rgba(255,255,255,0.02)] overflow-hidden flex flex-col justify-between">
              
              {/* Device Chrome Chrome Header */}
              <div className="flex items-center justify-between px-6 py-3.5 bg-black rounded-t-[24px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-850 border border-zinc-700/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-850 border border-zinc-700/40"></span>
                </div>
                <div className="px-6 py-[3px] bg-zinc-950 rounded-full border border-zinc-900 text-[10px] text-zinc-500 font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                  <span className="font-semibold text-zinc-400">https://</span>
                  <span className="text-[#EA580C]">pandawa.rama.systems</span>
                </div>
                <Laptop className="w-4 h-4 text-zinc-600" />
              </div>

              {/* Inside Monitor Board */}
              <div className="flex-1 bg-[#0c0c0e] text-white rounded-[22px] overflow-hidden p-3.5 sm:p-6 md:p-10 flex flex-col justify-between relative font-sans border border-zinc-900">
                
                {/* Navbar mockup */}
                <div className="flex justify-between items-center pb-4 border-b border-zinc-900">
                  <div className="flex items-center gap-2 font-black">
                    <span className="text-[#EA580C] font-mono tracking-wider text-xs font-black">// PANDAWA</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-[9px] text-zinc-500 font-mono">
                    <span>Linguistic Canvas</span>
                    <span className="text-[#EA580C]">● ACTIVE</span>
                  </div>
                </div>

                {/* Dashboard layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1">
                  
                  {/* Info details */}
                  <div className="md:col-span-7 space-y-4">
                    <span className="px-2 py-0.5 bg-orange-950/60 border border-orange-900/40 text-orange-400 text-[8px] font-mono uppercase tracking-widest rounded">
                      Generative Editorial Frame
                    </span>

                    <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                      Write Authentically <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
                        Without generic AI fluff.
                      </span>
                    </h3>

                    <p className="text-zinc-400 text-[10px] leading-relaxed max-w-[280px]">
                      Pandawa helps writers formulate complex brand stories by analyzing semantic structures and injecting brand tone perfectly.
                    </p>
                  </div>

                  {/* Telemetry node panel with layered image layout */}
                  <div className="md:col-span-5 relative flex items-center justify-center min-h-[190px]">
                    
                    {/* Extra Image 1: Behind left */}
                    <div className="absolute w-[85px] h-[110px] rounded-xl overflow-hidden shadow-md bg-zinc-950 border border-zinc-900 transform -translate-x-12 -translate-y-4 -rotate-12 opacity-50 transition-all duration-700 hover:opacity-90 hover:rotate-0">
                      <img 
                        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=350&auto=format&fit=crop"
                        alt="Typography research workspace"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Center compiler box */}
                    <div className="relative z-10 w-[145px] bg-zinc-950 border border-zinc-900 p-3 rounded-xl space-y-3 shadow-2xl text-left font-mono">
                      <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                        <span className="text-[7px] text-orange-500 font-bold">LST COMPILER</span>
                        <span className="text-zinc-600 text-[7px]">0.4ms</span>
                      </div>
                      <div className="space-y-1">
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full"></div>
                        <div className="h-1.5 w-[75%] bg-zinc-900 rounded-full"></div>
                      </div>
                      <p className="text-[8.5px] font-serif italic text-zinc-300">
                        "Visual components should anchor attention effortlessly."
                      </p>
                      <div className="text-[7px] text-zinc-650 flex justify-between">
                        <span>WORDS: 247</span>
                        <span className="text-orange-500 font-bold">COMPRESSED</span>
                      </div>
                    </div>

                    {/* Extra Image 2: Behind right */}
                    <div className="absolute w-[85px] h-[110px] rounded-xl overflow-hidden shadow-lg bg-zinc-950 border border-zinc-900 transform translate-x-12 translate-y-6 rotate-6 opacity-50 transition-all duration-700 hover:opacity-90 hover:rotate-0">
                      <img 
                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=350&auto=format&fit=crop"
                        alt="Editorial UI interface"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* CARD 3: SADEWA CONTROL ENGINE - Slides up covering Pandawa */}
          <div 
            className="absolute inset-0 w-full h-full transition-all duration-[1000ms] cubic-bezier(0.16, 1, 0.3, 1) select-none"
            style={{
              perspective: "1600px",
              transform: `
                rotateY(-10deg) rotateX(6deg) rotateZ(-0.5deg) 
                scale(${activeIndex === 2 ? 1 : 0.94}) 
                translateY(${activeIndex === 2 ? "0px" : "110%"})
              `,
              opacity: activeIndex === 2 ? 1 : 0.0,
              zIndex: 30,
              filter: `drop-shadow(-40px 60px 80px rgba(0,0,0,0.92))`
            }}
          >
            {/* Elegant Device Bezel wrapper */}
            <div className="w-full h-full bg-[#0d0d0f] rounded-[36px] p-2 sm:p-3 border border-zinc-800 shadow-[0_0_0_2px_rgba(255,255,255,0.02)] overflow-hidden flex flex-col justify-between">
              
              {/* Device Chrome Chrome Header */}
              <div className="flex items-center justify-between px-6 py-3.5 bg-black rounded-t-[24px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-850 border border-zinc-700/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-850 border border-zinc-700/40"></span>
                </div>
                <div className="px-6 py-[3px] bg-zinc-950 rounded-full border border-zinc-900 text-[10px] text-zinc-500 font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="font-semibold text-zinc-400">https://</span>
                  <span className="text-[#10B981]">sadewa.rama.systems</span>
                </div>
                <Laptop className="w-4 h-4 text-zinc-600" />
              </div>

              {/* Inside Monitor Board */}
              <div className="flex-1 bg-[#040805] text-white rounded-[22px] overflow-hidden p-3.5 sm:p-6 md:p-10 flex flex-col justify-between relative font-sans border border-emerald-950/60">
                
                {/* Navbar mockup */}
                <div className="flex justify-between items-center pb-4 border-b border-emerald-950/40">
                  <span className="text-emerald-500 font-bold font-mono tracking-wider text-xs font-bold">// SADEWA CORE</span>
                  <span className="text-[9px] text-emerald-400 bg-emerald-950/50 px-2.5 py-0.5 rounded-full border border-emerald-900/40 font-mono">SECURE HOST PIPELINE</span>
                </div>

                {/* Dashboard layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1">
                  
                  {/* Left info column */}
                  <div className="md:col-span-7 space-y-4">
                    <span className="px-2 py-0.5 bg-emerald-950/80 text-[#10B981] text-[8px] tracking-widest uppercase rounded border border-emerald-900/40 font-mono">
                      Autonomous Trigger Node
                    </span>

                    <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                      High Speed Agent <br />
                      <span className="text-[#10B981]">Platform Orchestration.</span>
                    </h3>

                    <p className="text-zinc-400 text-[10px] leading-relaxed max-w-[280px]">
                      Sadewa manages continuous pipeline deployments, syncing workspace accounts across Slack, Google Sheets, Stripe, and CRM nodes concurrently.
                    </p>
                  </div>

                  {/* Right statistics node with nested layered pictures */}
                  <div className="md:col-span-12 lg:col-span-5 relative flex items-center justify-center min-h-[190px]">
                    
                    {/* Extra Image 1: Behind left */}
                    <div className="absolute w-[85px] h-[110px] rounded-xl overflow-hidden shadow-md bg-zinc-950 border border-emerald-950 transform -translate-x-12 -translate-y-4 -rotate-6 opacity-40 transition-all duration-700 hover:opacity-90 hover:rotate-0">
                      <img 
                        src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=350&auto=format&fit=crop"
                        alt="Sadewa motherboard technology"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Center stats node */}
                    <div className="relative z-10 w-[145px] bg-zinc-950 border border-zinc-900 p-3 rounded-xl space-y-3 shadow-2xl skew-y-1 text-left">
                      <span className="text-[7.5px] text-[#10B981] font-mono block font-bold">// TELEMETRY STATE</span>
                      
                      <div className="pt-0.5 flex items-baseline gap-1">
                        <span className="text-xl font-bold font-sans">99.98%</span>
                        <span className="text-[7px] text-zinc-500 font-mono">RATE OK</span>
                      </div>

                      <div className="h-[2px] w-full bg-zinc-900 overflow-hidden rounded-full">
                        <div className="h-full bg-emerald-500 w-[94%]"></div>
                      </div>

                      <div className="space-y-1 text-zinc-400 text-[8px] font-mono">
                        <p>● trigger nodes: ONLINE</p>
                        <p>● workspace: SYNCED</p>
                      </div>
                    </div>

                    {/* Extra Image 2: Behind right */}
                    <div className="absolute w-[85px] h-[110px] rounded-xl overflow-hidden shadow-lg bg-zinc-950 border border-zinc-900 transform translate-x-12 translate-y-6 rotate-12 opacity-40 transition-all duration-700 hover:opacity-90 hover:rotate-0">
                      <img 
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=350&auto=format&fit=crop"
                        alt="Telemetry statistics data visualizer"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* Overlaid 3D Hovering Blue Crystal exactly as reference image */}
          <div 
            className="absolute -top-12 -right-8 w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 z-50 pointer-events-none animate-float-slow select-none transition-transform duration-1000"
            style={{
              filter: `drop-shadow(0 20px 40px ${current.glassGlow})`,
            }}
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform hover:rotate-45 transition-transform duration-1000">
              <defs>
                <linearGradient id="crystalBlue1" x1="100" y1="20" x2="30" y2="130" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
                <linearGradient id="crystalBlue2" x1="100" y1="20" x2="170" y2="130" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </linearGradient>
                <linearGradient id="crystalBlue3" x1="30" y1="130" x2="170" y2="130" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <linearGradient id="glassShire" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="white" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
              </defs>

              <polygon points="100,24 32,135 100,146" fill="url(#crystalBlue1)" stroke="#60A5FA" strokeWidth="1.5" strokeLinejoin="round" />
              <polygon points="100,24 168,135 100,146" fill="url(#crystalBlue2)" stroke="#93C5FD" strokeWidth="1.5" strokeLinejoin="round" />
              <polygon points="32,135 168,135 100,146" fill="url(#crystalBlue3)" stroke="#1D4ED8" strokeWidth="1" />

              <polygon points="100,28 100,140 155,130" fill="url(#glassShire)" opacity="0.35" />
              <circle cx="100" cy="24" r="5" fill="white" className="animate-pulse" />
            </svg>
          </div>

        </div>

      </div>

    </section>
  );
};
