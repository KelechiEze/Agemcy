import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";

interface ProjectItem {
  id: string;
  codename: string;
  badgeUrl: string;
  title: string;
  imageUrl: string;
  services: string[];
  link: string;
}

export const WorksSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const projects: ProjectItem[] = [
    {
      id: "01",
      codename: "KRESNA",
      badgeUrl: "https://framerusercontent.com/images/91emvUr6MxW0mmNdjgIXX7slCu8.png?width=485&height=120",
      title: "Designing a clear AI platform brand identity for Kresna",
      imageUrl: "https://framerusercontent.com/images/94i2bNiDx9DihClykHXrSf2SYc.jpg?width=2088&height=1200",
      services: ["Branding", "Website", "3D Content"],
      link: "#kresna-case",
    },
    {
      id: "02",
      codename: "PANDAWA",
      badgeUrl: "https://framerusercontent.com/images/VmHBip8pTPzom1Ihgnqi8elZV5M.png?width=520&height=128",
      title: "Positioning Pandawa’s brand beyond generic AI writers",
      imageUrl: "https://framerusercontent.com/images/gqCNxYEzTLhGZSc4LNpECSOFm0.jpg?width=2088&height=1200",
      services: ["Branding", "Web UI", "Copy / Structure"],
      link: "#pandawa-case",
    },
    {
      id: "03",
      codename: "SADEWA",
      badgeUrl: "https://framerusercontent.com/images/S6wPTNIZYXCqDeL26kzsHrnBxxQ.png?width=548&height=128",
      title: "Building a confident digital presence for Sadewa",
      imageUrl: "https://framerusercontent.com/images/d2xvo9PcWFYl5b0iw8d7ougbuE.jpg?width=2088&height=1200",
      services: ["Branding", "Website", "3D Dev Solution"],
      link: "#sadewa-case",
    },
    {
      id: "04",
      codename: "BIMA",
      badgeUrl: "https://framerusercontent.com/images/Z7GDJBWdmNR1WwCk7f5T9FKm8mI.png?width=393&height=128",
      title: "Turning Bima’s AI product into a clear experience",
      imageUrl: "https://framerusercontent.com/images/2PNAAtNhccT7KynfN5ycivPnW2s.jpg?width=1392&height=800",
      services: ["Product Identity", "UX Design", "Custom Dev"],
      link: "#bima-case",
    },
  ];

  // Continuous loop animate using gsap
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const marqueeWidth = marquee.scrollWidth;
    
    // Smooth infinite GSAP slide
    const anim = gsap.to(marquee, {
      x: -marqueeWidth / 2,
      duration: 22,
      ease: "none",
      repeat: -1,
    });

    return () => {
      anim.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      id="works" 
      className="relative w-full bg-[#000000] text-white border-b border-zinc-900 overflow-hidden select-none"
    >
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:60px_60px] opacity-10 pointer-events-none"></div>

      {/* TOP HEADER: LIQUID TICKER MARQUEE */}
      <div className="w-full border-t border-b border-zinc-900 bg-[#030303] py-8 overflow-hidden relative flex items-center">
        
        {/* SVG filter for the magnificent liquid/turbulent displacement effect seen in the raw HTML */}
        <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
          <defs>
            <filter id="works-ticker-turb" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.0125" numOctaves="4" seed="442" stitchTiles="stitch" />
              <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        <div 
          ref={marqueeRef}
          className="flex whitespace-nowrap gap-[100px] will-change-transform"
          style={{ width: "max-content" }}
        >
          {/* Main Ticker Loop list (rendered twice for seamless wrap) */}
          {[1, 2].map((loopIdx) => (
            <div key={loopIdx} className="flex gap-[100px] items-center">
              
              <div className="flex items-center gap-4">
                <h2 className="text-3xl sm:text-4xl md:text-[45px] font-black uppercase tracking-tight font-sans">
                  Works
                </h2>
                <span className="text-xs sm:text-sm font-mono tracking-wider px-3 py-1 bg-zinc-950 border border-zinc-900 rounded-full text-[#E5B80B]">
                  (04)
                </span>
              </div>

              {/* Hand-written Top Picks with signature noise filter applied */}
              <div 
                className="text-2xl sm:text-3.5xl tracking-normal text-[#E5B80B]"
                style={{
                  fontFamily: "'Reenie Beanie', cursive",
                  filter: "url(#works-ticker-turb)",
                }}
              >
                Top Picks
              </div>

              <div className="flex items-center gap-4">
                <h2 className="text-3xl sm:text-4xl md:text-[45px] font-black uppercase tracking-tight text-zinc-600 font-sans">
                  CASE ARCHIVES
                </h2>
                <span className="text-zinc-700 text-xs font-mono">// COMPLETE SOLS</span>
              </div>

              <div 
                className="text-2xl sm:text-3.5xl tracking-normal text-[#E5B80B]"
                style={{
                  fontFamily: "'Reenie Beanie', cursive",
                  filter: "url(#works-ticker-turb)",
                }}
              >
                Top Picks
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* CASE STUDIES LIST / GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-zinc-900">
        
        {projects.map((proj, idx) => (
          <div 
            key={proj.id}
            className="group relative flex flex-col justify-between border-r md:border-b-0 border-b last:border-b-0 border-zinc-900 bg-black min-h-[580px] p-6 lg:p-8 xl:p-10 transition-colors duration-500 hover:bg-[#151515]"
          >
            {/* Top Border Hover line overlay */}
            <div className="absolute top-0 inset-x-0 h-[1.5px] bg-[#E5B80B] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

            {/* Content: Badge logo & Bold title description info */}
            <div className="space-y-6">
              
              {/* Logo icon picture */}
              <div className="h-14 flex items-center justify-start">
                <img 
                  src={proj.badgeUrl}
                  alt={`${proj.codename} Logo Identifier`}
                  className="max-h-8 object-contain object-left filter invert brightness-200 transition-transform duration-500 group-hover:-translate-y-1"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Title Description */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#E5B80B]">0{proj.id}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5B80B]"></span>
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">{proj.codename}</span>
                </div>
                <h3 className="text-lg xl:text-xl font-bold tracking-tight text-zinc-100 group-hover:text-white leading-snug">
                  {proj.title}
                </h3>
              </div>

            </div>

            {/* Center: Image viewport scale */}
            <div className="my-8 aspect-[16/10] rounded-2xl border border-zinc-900 group-hover:border-zinc-850 overflow-hidden relative shadow-lg shadow-black/60 bg-[#0d0d0f]">
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
              <img 
                src={proj.imageUrl}
                alt={`${proj.codename} Device Screenshot mockup`}
                className="w-full h-full object-cover transform duration-1000 scale-[1.01] group-hover:scale-[1.07] brightness-[0.85] group-hover:brightness-100"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom: Auxiliary Services tags + CTA link hover */}
            <div className="pt-6 border-t border-zinc-900 group-hover:border-zinc-800 flex items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1">
                {proj.services.slice(0, 2).map((svc) => (
                  <span 
                    key={svc}
                    className="text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-900 text-zinc-500"
                  >
                    {svc}
                  </span>
                ))}
              </div>

              <div className="p-2 rounded-full border border-zinc-900 group-hover:border-[#E5B80B] group-hover:bg-[#E5B80B]/10 transition-colors">
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E5B80B] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};
