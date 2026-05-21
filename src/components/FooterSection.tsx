import React, { useState } from "react";
import { ArrowUpRight, Check, Send, Sparkles } from "lucide-react";

export const FooterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const socials = [
    { name: "X/Twitter", href: "https://x.com" },
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Linkedin", href: "https://linkedin.com" },
    { name: "Github", href: "https://github.com" },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setSubmitted(false);
      }, 3500);
    }
  };

  return (
    <footer 
      id="footer" 
      className="relative w-full bg-[#030303] text-white border-t border-zinc-900 select-none overflow-hidden"
    >
      {/* Background Grid Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10 pointer-events-none"></div>

      {/* 1. START A PROJECT LARGE CALL TO ACTION */}
      <a 
        href="mailto:contact@rama.studio?subject=Start%20a%20Project"
        className="group relative block w-full border-b border-zinc-900 bg-black overflow-hidden transition-all duration-[800ms] hover:bg-[#070709]"
      >
        <div className="w-full px-6 py-16 sm:py-24 md:py-32 xl:py-36 mx-auto flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl relative z-10 text-left">
          
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-[0.35em] text-[#E5B80B] block uppercase">
              // READY FOR IMPACT
            </span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl xl:text-[100px] font-extrabold uppercase tracking-tighter text-zinc-200 group-hover:text-white leading-[0.85] font-sans transition-all duration-700">
              start a<br />
              <span className="text-[#E5B80B] group-hover:text-amber-300">project</span>
            </h2>
          </div>

          {/* Interactive Arrow Reveal Circle button */}
          <div className="relative">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full border border-zinc-800 bg-zinc-950 group-hover:bg-[#E5B80B] group-hover:border-[#E5B80B] flex items-center justify-center transition-all duration-500 shadow-2xl scale-100 group-hover:scale-105">
              <ArrowUpRight className="w-8 h-8 sm:w-12 sm:h-12 text-zinc-500 group-hover:text-black transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
            </div>
            
            {/* Spinning decorative orbit tag around layout button */}
            <div className="absolute -inset-4 sm:-inset-6 border border-dashed border-zinc-900 group-hover:border-[#E5B80B]/20 rounded-full animate-spin [animation-duration:15s] pointer-events-none"></div>
          </div>

        </div>

        {/* Ambient background hover glow accent */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[340px] h-[340px] rounded-full filter blur-[100px] bg-[#E5B80B]/5 pointer-events-none group-hover:bg-[#E5B80B]/10 transition-all duration-700"></div>
      </a>

      {/* NAVIGATION & SOCIAL & INTERACTIVE MULTI-GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 max-w-7xl mx-auto divide-y lg:divide-y-0 lg:divide-x divide-zinc-900 border-b border-zinc-900">
        
        {/* LEFT COMPARTMENT: THE BRANDING BLOCK AND CREDITS */}
        <div className="lg:col-span-4 p-8 sm:p-12 xl:p-16 flex flex-col justify-between space-y-12 bg-[#020202] text-left">
          
          <div className="space-y-6">
            {/* Rama Visual branding image */}
            <div className="h-16 flex items-center justify-start opacity-85 hover:opacity-100 transition-opacity">
              <img 
                src="https://framerusercontent.com/images/bBipwFZdhYhEBPNusdVP6Ile7tQ.png?width=964&height=577"
                alt="RAMA Stylized Core Frame Seal"
                className="max-h-12 object-contain object-left filter brightness-200 invert"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <p className="text-zinc-400 text-sm font-sans leading-relaxed max-w-xs">
              Designing absolute visual architectures that convert simple interactions into premium cognitive value shifts.
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-zinc-900/60 font-mono text-xs text-zinc-500 uppercase tracking-widest">
            <p className="text-zinc-405 font-bold">// HQ: KUNINGAN, WEST JAVA // EST. 2016</p>
            <p className="text-zinc-600">© 2026 RAMA® STUDIO. ALL RIGHTS RESERVED.</p>
          </div>

        </div>

        {/* CENTER COMPARTMENT: FOLLOW US & NEWSLETTER FORM */}
        <div className="lg:col-span-5 p-8 sm:p-12 xl:p-16 flex flex-col justify-between space-y-12 bg-[#030303] text-left">
          
          {/* Handwritten Follow Us with sketch noise filter */}
          <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
            <defs>
              <filter id="framer-follow-turb" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.0133" numOctaves="4" seed="138" stitchTiles="stitch" />
                <feDisplacementMap in="SourceGraphic" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>

          <div className="space-y-6">
            <div 
              className="text-2xl text-[#E5B80B] tracking-normal inline-block select-none transform -rotate-1"
              style={{
                fontFamily: "'Reenie Beanie', cursive",
                filter: "url(#framer-follow-turb)",
              }}
            >
              Follow Us
            </div>

            {/* Row of line-indicator social hovers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
              {socials.map((soc) => (
                <a 
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/soc block text-[11px] font-mono tracking-widest text-zinc-400 hover:text-white transition-colors duration-300 relative pb-1"
                >
                  <span>{soc.name}</span>
                  {/* Subtle expansion line indicator underneath */}
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#E5B80B] scale-x-0 group-hover/soc:scale-x-100 transition-transform duration-300 origin-left"></span>
                </a>
              ))}
            </div>
          </div>

          {/* Core newsletter subscriber form box */}
          <div className="space-y-4 pt-8 border-t border-zinc-900/60">
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest text-[#E5B80B] uppercase block">
                // PERIODICAL DIGESTS
              </span>
              <p className="text-xs text-zinc-500">
                Subscribe to our newsletter for visual insights & strategies.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR EMAIL"
                disabled={submitted}
                className="flex-1 bg-black border border-zinc-900 focus:border-[#E5B80B] rounded-xl px-4 py-2.5 text-xs text-white font-mono tracking-wider focus:outline-none transition-all placeholder:text-zinc-600 disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={submitted}
                className="bg-zinc-900 hover:bg-[#E5B80B] hover:text-black text-white px-4 py-2.5 rounded-xl transition-all duration-300 border border-zinc-850 hover:border-[#E5B80B] flex items-center justify-center min-w-[45px] disabled:bg-zinc-950 disabled:border-zinc-900"
              >
                {submitted ? (
                  <Check className="w-4 h-4 text-emerald-500 animate-pulse" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
              </button>
            </form>

            {submitted && (
              <p className="text-[10px] text-emerald-500 font-mono animate-fade-in flex items-center gap-1.5 pt-1 uppercase">
                <Sparkles className="w-3.5 h-3.5" /> Successfully Synced! Welcome to RAMA.
              </p>
            )}
          </div>

        </div>

        {/* RIGHT COMPARTMENT: LOOPING ARTWORK VIDEO & QUICK LINKS */}
        <div className="lg:col-span-3 p-8 sm:p-12 xl:p-16 flex flex-col justify-between space-y-12 bg-[#040405] text-left relative overflow-hidden">
          
          {/* Abstract skew video box requested: loop MP4 video at rotate(-16deg) */}
          <div className="absolute top-1/2 -right-16 -translate-y-1/2 w-44 h-56 rounded-2xl overflow-hidden border border-zinc-900/60 shadow-2xl opacity-15 hover:opacity-40 transition-opacity duration-700 transform rotate-[-12deg] pointer-events-none hidden sm:block">
            <video 
              src="https://framerusercontent.com/assets/gtE8eL5FaBaxgb4xEEslwTr2K1o.mp4"
              loop
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3 relative z-10">
            <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase block">
              // DIRECTORIES
            </span>
            <div className="flex flex-col space-y-2">
              <a href="#about" className="text-sm text-zinc-400 hover:text-white font-sans transition-colors block">
                About RAMA
              </a>
              <a href="#works" className="text-sm text-zinc-400 hover:text-white font-sans transition-colors block">
                Core Portfolio
              </a>
              <a href="#services" className="text-sm text-zinc-400 hover:text-white font-sans transition-colors block">
                Studio Services
              </a>
              <a href="#team" className="text-sm text-zinc-400 hover:text-white font-sans transition-colors block">
                Recruits & Team
              </a>
              <a href="#blog" className="text-sm text-zinc-400 hover:text-white font-sans transition-colors block">
                Latest News Publication
              </a>
            </div>
          </div>

          {/* Bottom Reach Out block */}
          <div className="space-y-1.5 pt-6 border-t border-zinc-900 relative z-10 flex flex-col items-start justify-end">
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#E5B80B] uppercase">
              // REACH OUT
            </span>
            <a 
              href="mailto:contact@rama.studio" 
              className="text-[#E5B80B] hover:text-white font-black tracking-tight text-lg underline transition-colors block"
            >
              contact@rama.studio
            </a>
            
            {/* Velox Themes Credits placeholder seen in native footer */}
            <div className="pt-2 text-[9px] font-mono text-zinc-600 flex items-center gap-1">
              <span>Made by</span>
              <a href="https://veloxthemes.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#E5B80B] hover:underline uppercase tracking-widest font-bold">
                Velox Themes
              </a>
            </div>
          </div>

        </div>

      </div>

    </footer>
  );
};
