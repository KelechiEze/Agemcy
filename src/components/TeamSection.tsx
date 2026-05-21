import React, { useState } from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
  accent: string;
}

export const TeamSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const team: TeamMember[] = [
    {
      id: "01",
      name: "Dwi bhagaskara",
      role: "Founder",
      imageUrl: "https://framerusercontent.com/images/JxwU3O7pozLmbOoniwdpe5LGAk.jpg?width=672&height=900",
      bio: "Forging brand space architectures and digital visions with absolute discipline.",
      accent: "#E5B80B",
    },
    {
      id: "02",
      name: "Amy putri",
      role: "Social media specialist",
      imageUrl: "https://framerusercontent.com/images/A3uHBButjxd7WzDnkG9DYBvSODs.jpg?width=672&height=900",
      bio: "Crafting real-time narrative dialogues across digital grids and content networks.",
      accent: "#EA580C",
    },
    {
      id: "03",
      name: "Jonathan setiadi",
      role: "Creative Director",
      imageUrl: "https://framerusercontent.com/images/e8YHKjEmqhxqPxUY8ddkvCPbk.jpg?width=672&height=900",
      bio: "Directing photorealistic layout aesthetics and interactive dimensional systems.",
      accent: "#3B82F6",
    },
    {
      id: "04",
      name: "Sarah fadilah",
      role: "Brand Designer",
      imageUrl: "https://framerusercontent.com/images/V0ZV4pxwSSUCSBO2VWF8vTHgAGY.jpg?width=672&height=900",
      bio: "Conceptualizing minimal geometric guides, modern typography pairings, and layouts.",
      accent: "#10B981",
    },
  ];

  return (
    <section 
      id="team" 
      className="relative w-full min-h-[600px] lg:min-h-screen bg-black text-white grid grid-cols-1 lg:grid-cols-12 border-b border-zinc-900 overflow-hidden select-none"
    >
      {/* Background Subtle Tiling Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10 pointer-events-none"></div>

      {/* LEFT COLUMN: THE DETAILS CONTAINER */}
      <div className="lg:col-span-5 xl:col-span-4 border-r border-zinc-900 p-8 sm:p-12 md:p-16 xl:p-20 flex flex-col justify-between relative z-10 bg-[#070708] text-left">
        
        {/* Ambient Backlight reflecting active portraits */}
        <div 
          className="absolute top-1/3 left-0 w-80 h-80 rounded-full opacity-[0.03] filter blur-[120px] pointer-events-none transition-all duration-700"
          style={{ backgroundColor: hoveredIdx !== null ? team[hoveredIdx].accent : "#E5B80B" }}
        />

        {/* Hand-written Cursive "Our team" title with sketch noise filter */}
        <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
          <defs>
            <filter id="framer-team-turb" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.0133" numOctaves="4" seed="637" stitchTiles="stitch" />
              <feDisplacementMap in="SourceGraphic" scale="1.54" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        <div className="pb-8">
          <div 
            className="text-3xl sm:text-4xl text-[#E5B80B] tracking-normal inline-block select-none transform -rotate-3"
            style={{
              fontFamily: "'Reenie Beanie', cursive",
              filter: "url(#framer-team-turb)",
            }}
          >
            Our team
          </div>
        </div>

        {/* Center: Headline Wording */}
        <div className="my-[4vh] space-y-6">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase block">
            // SPECIALIST RECRUITS
          </span>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-zinc-100 uppercase font-sans leading-[1.1]">
            the<br />
            chosen<br />
            ones.
          </h2>
          <p className="text-xs text-zinc-500 font-mono leading-relaxed pt-4 border-t border-zinc-900 max-w-xs uppercase">
            A small collection of developers, planners, and visual directors operating in perfect visual synchrony.
          </p>
        </div>

        {/* Bottom Abstract Logo background thumbnail requested in HTML: https://framerusercontent.com/images/vH237uspU83Kse9CYcBjHYJJ8.png */}
        <div className="relative w-28 h-28 border border-zinc-900 rounded-2xl overflow-hidden bg-black p-1 hover:border-[#E5B80B]/20 transition-colors group">
          <img 
            src="https://framerusercontent.com/images/vH237uspU83Kse9CYcBjHYJJ8.png?width=1200&height=1200"
            alt="Rama brand seal emblem symbol"
            className="w-full h-full object-cover rounded-xl brightness-50 group-hover:brightness-90 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-2 text-center text-[7px] font-mono text-zinc-650 uppercase tracking-widest leading-none pointer-events-none group-hover:text-white transition-colors">
            RAMA SEAL
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: THE COMPACT PORTRAITS DECK */}
      <div className="lg:col-span-7 xl:col-span-8 bg-[#040405] p-6 sm:p-12 md:p-16 xl:p-24 flex items-center justify-center relative min-h-[500px] lg:min-h-0">
        
        {/* Soft atmospheric gradient */}
        <div className="absolute inset-0 bg-radial-gradient from-zinc-950 via-transparent to-transparent pointer-events-none opacity-80" />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 w-full max-w-5xl z-10">
          {team.map((member, idx) => {
            const isHovered = hoveredIdx === idx;
            const isAnyHovered = hoveredIdx !== null;
            
            return (
              <div
                key={member.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group flex flex-col justify-between bg-black rounded-3xl p-4 border border-zinc-900/80 transition-all duration-500 hover:border-zinc-800 hover:bg-[#121213] relative overflow-hidden text-left"
                style={{
                  transform: isHovered ? "scale(1.03) translateY(-8px)" : isAnyHovered ? "scale(0.97)" : "scale(1.0)",
                  opacity: isHovered ? 1 : isAnyHovered ? 0.6 : 1,
                  boxShadow: isHovered ? `0 20px 40px -15px rgba(0,0,0,0.8)` : "none"
                }}
              >
                {/* Micro accent top bar */}
                <div 
                  className="absolute top-0 inset-x-0 h-1 transition-all duration-500"
                  style={{ 
                    backgroundColor: member.accent,
                    transform: isHovered ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left"
                  }}
                />

                {/* Portrait container image */}
                <div className="aspect-[3/4] rounded-2xl overflow-hidden relative border border-zinc-900/60 bg-zinc-950 mb-4">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover transform duration-1000 scale-[1.01] group-hover:scale-110 brightness-90 group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Glass Card shade overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-mono tracking-widest text-zinc-400 bg-black/75 px-2.5 py-1 rounded-full border border-zinc-800">
                      ({member.id})
                    </span>
                  </div>
                </div>

                {/* Info titles text content */}
                <div className="space-y-2">
                  <div className="space-y-0.5">
                    <h3 className="text-base font-black tracking-tight text-zinc-150 group-hover:text-white uppercase transition-colors">
                      {member.name}
                    </h3>
                    <p 
                      className="text-[10px] font-mono tracking-wider transition-colors font-bold uppercase"
                      style={{ color: isHovered ? member.accent : "#8c8c8c" }}
                    >
                      {member.role}
                    </p>
                  </div>

                  {/* Micro bio detailed text */}
                  <div 
                    className="overflow-hidden transition-all duration-500"
                    style={{
                      maxHeight: isHovered ? "60px" : "0px",
                      opacity: isHovered ? 1 : 0,
                    }}
                  >
                    <p className="text-[10.5px] leading-relaxed text-zinc-400 font-sans pb-1 duration-300">
                      {member.bio}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
};
