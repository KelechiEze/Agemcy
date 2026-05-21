import React, { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight, Github, Twitter, Instagram } from "lucide-react";
import { RamaLogo } from "./RamaLogo";
import { gsap } from "gsap";

interface NavigationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onViewWorks: () => void;
}

export const NavigationOverlay: React.FC<NavigationOverlayProps> = ({
  isOpen,
  onClose,
  onViewWorks,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const ftrRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const menuItems = [
    { name: "Our Works", action: () => { onViewWorks(); handleCloseWithAnim(); } },
    { name: "Studio Services", href: "#services" },
    { name: "About RAMA", href: "#about" },
    { name: "Global Hubs", href: "#hubs" },
    { name: "Let's Converse", href: "#contact" },
  ];

  // Sync state for loading
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    }
  }, [isOpen]);

  // Entrance and Exit animations managed via single state lifecycle
  useEffect(() => {
    if (!shouldRender) return;

    if (isOpen) {
      // Create entrance timeline
      if (tlRef.current) tlRef.current.kill();
      
      const tl = gsap.timeline();
      tlRef.current = tl;

      // Set initial states
      gsap.set(overlayRef.current, { yPercent: -100, opacity: 0 });
      gsap.set(headerRef.current, { opacity: 0, y: -20 });
      gsap.set(ftrRef.current, { opacity: 0, y: 20 });
      
      const links = overlayRef.current?.querySelectorAll(".menu-link-wrapper");
      if (links) {
        gsap.set(links, { opacity: 0, y: 50 });
      }

      // Animate overlay down
      tl.to(overlayRef.current, {
        yPercent: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power4.out"
      });

      // Animate header and footer
      tl.to([headerRef.current, ftrRef.current], {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1
      }, "-=0.3");

      // Stagger link entries
      if (links && links.length > 0) {
        tl.to(links, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.08
        }, "-=0.4");
      }
    }
  }, [shouldRender, isOpen]);

  // Handle manual or overlay custom exit sequence
  const handleCloseWithAnim = () => {
    if (tlRef.current) tlRef.current.kill();
    
    const tl = gsap.timeline({
      onComplete: () => {
        setShouldRender(false);
        onClose();
      }
    });
    tlRef.current = tl;

    const links = overlayRef.current?.querySelectorAll(".menu-link-wrapper");
    if (links && links.length > 0) {
      tl.to(links, {
        opacity: 0,
        y: 30,
        duration: 0.35,
        ease: "power2.in",
        stagger: 0.04
      });
    }

    tl.to([headerRef.current, ftrRef.current], {
      opacity: 0,
      y: -15,
      duration: 0.25,
      ease: "power2.in"
    }, "<");

    tl.to(overlayRef.current, {
      yPercent: -100,
      opacity: 0,
      duration: 0.55,
      ease: "power3.inOut"
    }, "-=0.15");
  };

  // Wire back closure if parent modifies key
  useEffect(() => {
    if (!isOpen && shouldRender) {
      handleCloseWithAnim();
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-[#000000]/98 backdrop-blur-md flex flex-col justify-between p-6 md:p-12 xl:p-16 text-white overflow-y-auto"
    >
      {/* Top Header */}
      <div ref={headerRef} className="flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <RamaLogo size={36} color="#E5B80B" />
          <span className="font-semibold tracking-wider text-sm text-[#E5B80B]">STUDIO®</span>
        </div>
        <button
          onClick={handleCloseWithAnim}
          className="border border-zinc-800 p-3 rounded-full hover:bg-zinc-900 hover:border-zinc-700 hover:text-[#E5B80B] transition-all cursor-pointer group"
          id="close-menu-btn"
          aria-label="Close Menu"
        >
          <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      {/* Main Links */}
      <div className="my-[4vh] max-w-4xl z-10">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-6 font-mono">
          // NAVIGATION MENU
        </p>
        <nav className="flex flex-col space-y-3 sm:space-y-5">
          {menuItems.map((item, index) => (
            <div key={index} className="group overflow-hidden menu-link-wrapper">
              {item.action ? (
                <button
                  onClick={item.action}
                  className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-left block w-full hover:text-[#E5B80B] transition-colors duration-300 cursor-pointer flex items-baseline justify-between py-1 border-b border-zinc-900 group-hover:border-zinc-800"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[#E5B80B] text-xs font-mono mr-2">0{index + 1}</span>
                    {item.name}
                  </span>
                  <ArrowUpRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 text-[#E5B80B]" />
                </button>
              ) : (
                <a
                  href={item.href}
                  className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-left block w-full hover:text-[#E5B80B] transition-colors duration-300 flex items-baseline justify-between py-1 border-b border-zinc-900 group-hover:border-zinc-800"
                  onClick={handleCloseWithAnim}
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[#E5B80B] text-xs font-mono mr-2">0{index + 1}</span>
                    {item.name}
                  </span>
                  <ArrowUpRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 text-[#E5B80B]" />
                </a>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Details */}
      <div 
        ref={ftrRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-zinc-900 text-zinc-500 text-xs sm:text-sm font-mono z-10"
      >
        <div>
          <p className="text-zinc-600 mb-2">// CORE OBJECTIVE</p>
          <p className="text-zinc-400 max-w-xs font-sans">
            Refining identities and crafting signature visual systems for forward-thinking clients.
          </p>
        </div>
        <div>
          <p className="text-zinc-600 mb-2">// GLOBAL REPRESENTATION</p>
          <p className="text-zinc-400">Jakarta • Tokyo • London • San Francisco</p>
          <p className="text-[#E5B80B] hover:underline cursor-pointer font-sans mt-1">hello@ramastudio.world</p>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-zinc-600 mb-2">// COMMUNICATE</p>
            <div className="flex gap-4 text-zinc-400">
              <a href="#twitter" className="hover:text-white transition-colors"><Twitter className="w-4 h-4 inline" /> Twitter</a>
              <a href="#instagram" className="hover:text-white transition-colors"><Instagram className="w-4 h-4 inline" /> Instagram</a>
              <a href="#github" className="hover:text-white transition-colors"><Github className="w-4 h-4 inline" /> Github</a>
            </div>
          </div>
          <p className="text-zinc-700 text-[10px] mt-4 font-mono">
            © 2026 RAMA STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </div>
  );
};

