import React, { useState } from "react";
import { MoveRight } from "lucide-react";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export const ServicesSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const services: ServiceItem[] = [
    {
      id: "01",
      name: "branding",
      description: "Crafting iconic brand narratives, visual guidelines, guidelines, and corporate systems that anchor perception.",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
      tags: ["Identity", "Guidelines", "Slogans"],
    },
    {
      id: "02",
      name: "Social media",
      description: "High-impact daily visual design, brand grids, and custom motion strategies targeted to engage social channels.",
      imageUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop",
      tags: ["Social Kit", "Grid Aesthetics", "Video Assets"],
    },
    {
      id: "03",
      name: "3D",
      description: "Photorealistic dimensional setups, interactive web GL assets, and modern procedural glass-mesh art models.",
      imageUrl: "https://framerusercontent.com/images/eH0784jTygubQiIa8fvaNl3TUvw.jpeg?width=1856&height=2240",
      tags: ["Blender Tech", "Glassmorphism", "Procedural"],
    },
    {
      id: "04",
      name: "website",
      description: "Cutting-edge responsive frontends with micro-animations, fast load times, and absolute visual precision.",
      imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
      tags: ["React & Vite", "Dynamic GSAP", "SEO Built"],
    },
    {
      id: "05",
      name: "Motion",
      description: "Immersive typographic reels, brand logo reveals, and advanced interactive scroll-driven UI physics.",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      tags: ["AE Rigging", "Micro-Physics", "Logo Ident"],
    },
  ];

  const current = services[activeIdx];

  return (
    <section 
      id="services" 
      className="relative w-full min-h-[620px] lg:min-h-screen bg-black text-white grid grid-cols-1 lg:grid-cols-12 border-b border-zinc-900 overflow-hidden select-none"
    >
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:45px_45px] opacity-15 pointer-events-none"></div>

      {/* LEFT COLUMN: THE GRAPHICAL SERVICE PREVIEW MASK */}
      <div className="lg:col-span-5 xl:col-span-5 bg-[#050506] border-r border-zinc-900 relative flex items-center justify-center p-8 sm:p-14 lg:p-20 overflow-hidden min-h-[360px] lg:min-h-0">
        
        {/* Soft Background Radial Light */}
        <div className="absolute inset-0 bg-radial-gradient from-zinc-950 via-transparent to-transparent opacity-95"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-[0.03] filter blur-[110px] bg-[#E5B80B] pointer-events-none"></div>

        {/* Framing Bezel as in Services (Phone) */}
        <div className="relative w-full max-w-[420px] aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden border border-zinc-800 shadow-3xl bg-zinc-950 group">
          
          {/* Loop over image resources to render absolute layered opacity crossfades */}
          {services.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={item.id}
                className="absolute inset-0 w-full h-full transition-all duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1)"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: `scale(${isActive ? 1.0 : 1.08})`,
                  zIndex: isActive ? 10 : 0
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover brightness-[0.75] contrast-105 group-hover:scale-[1.04] transition-transform duration-[1200ms]"
                  referrerPolicy="no-referrer"
                />
              </div>
            );
          })}

          {/* Glare mask overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-15 pointer-events-none flex flex-col justify-end p-6">
            <div className="flex gap-1.5 pt-4">
              {current.tags.map((tg) => (
                <span key={tg} className="text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-black/60 border border-zinc-800 text-zinc-400 font-semibold uppercase">
                  {tg}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* RIGHT COLUMN: THE INTERACTIVE TEXT DETAILS ACCORDION CONTAINER */}
      <div className="lg:col-span-7 xl:col-span-7 p-6 sm:p-12 md:p-16 xl:p-24 flex flex-col justify-between relative z-10 bg-[#070708] text-left">
        
        {/* Custom sketch-displacement filter as requested in Framer raw code structure */}
        <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
          <defs>
            <filter id="framer-services-turb" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.0133" numOctaves="4" seed="533" stitchTiles="stitch" />
              <feDisplacementMap in="SourceGraphic" scale="1.45" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        {/* Hand-sketched "Services" dynamic title label with noise displacement */}
        <div className="pb-8">
          <div 
            className="text-3xl sm:text-4xl text-[#E5B80B] tracking-normal inline-block select-none transform -rotate-2"
            style={{
              fontFamily: "'Reenie Beanie', cursive",
              filter: "url(#framer-services-turb)",
            }}
          >
            Services
          </div>
        </div>

        {/* The interactive list queue (01) branding through (05) Motion */}
        <div className="my-auto space-y-2 py-6">
          {services.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div 
                key={item.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="group/item border-b border-zinc-900/60 pb-5 pt-3 transition-colors duration-300 cursor-pointer text-left"
              >
                
                <div className="flex items-start gap-4 sm:gap-6 justify-between">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    {/* Index tag */}
                    <span 
                      className={`text-[11px] sm:text-xs font-mono tracking-widest font-black transition-all ${
                        isActive ? "text-[#E5B80B]" : "text-zinc-600 group-hover/item:text-zinc-450"
                      }`}
                    >
                      ({item.id})
                    </span>

                    {/* Service title identifier */}
                    <h3 
                      className={`text-2xl sm:text-3xl xl:text-[35px] font-extrabold tracking-tight uppercase transition-all duration-300 ${
                        isActive 
                          ? "text-zinc-100 scale-100" 
                          : "text-zinc-600 hover:text-zinc-400 group-hover/item:text-zinc-400 scale-[0.98] origin-left"
                      }`}
                    >
                      {item.name}
                    </h3>
                  </div>

                  <div className={`p-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3 group-hover/item:opacity-40"
                  }`}>
                    <MoveRight className="w-5 h-5 text-[#E5B80B]" />
                  </div>
                </div>

                {/* Micro description expanded container */}
                <div 
                  className="overflow-hidden transition-all duration-[600ms] cubic-bezier(0.16, 1, 0.3, 1)"
                  style={{
                    maxHeight: isActive ? "80px" : "0px",
                    opacity: isActive ? 1 : 0,
                    marginTop: isActive ? "12px" : "0px"
                  }}
                >
                  <p className="text-sm text-zinc-400 font-sans leading-relaxed max-w-lg pl-10">
                    {item.description}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom meta spec line */}
        <div className="pt-6 border-t border-zinc-900 border-dashed flex justify-between items-center text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
          <span>// CREATING COGNITIVE VALUE SHIFTS</span>
          <span className="text-[#E5B80B]">ACTIVE SECTOR CODE: 0{activeIdx + 1} // ACTIVE</span>
        </div>

      </div>

    </section>
  );
};
