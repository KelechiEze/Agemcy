import React, { useState, useRef, useEffect } from "react";
import { HelpCircle, Layers, Cpu, Compass } from "lucide-react";

interface HeroRightProps {
  onOpenMenu: () => void;
}

export const HeroRight: React.FC<HeroRightProps> = ({ onOpenMenu }) => {
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hotspots overlaid beautiful coordinates on the full-bleed video to provide interactive precision!
  const hotspots = [
    {
      id: "smiley",
      label: "Tactile Smiley",
      description: "Low-density inflatable polymer structure styled with a custom 3D high-gloss sheen.",
      x: "15%",
      y: "48%",
      icon: <Compass className="w-3.5 h-3.5 text-black" />,
    },
    {
      id: "jacket",
      label: "98% Puffer Fill",
      description: "Custom oversized silhouette structured from heavy-weave water-resistant synthetic fiber.",
      x: "65%",
      y: "45%",
      icon: <Layers className="w-3.5 h-3.5 text-black" />,
    },
    {
      id: "patch",
      label: "Concentric Target Badge",
      description: "Embroidered high-density utility patch representing agency navigational nodes.",
      x: "78%",
      y: "50%",
      icon: <Cpu className="w-3.5 h-3.5 text-black" />,
    },
    {
      id: "lightning",
      label: "Static Bolt",
      description: "Gold-accented inflatable lightning bolt representing raw agency momentum.",
      x: "82%",
      y: "35%",
      icon: <HelpCircle className="w-3.5 h-3.5 text-black" />,
    },
  ];

  // Ensure video plays automatically and loops
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay failed:", error);
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full min-h-[500px] md:min-h-[700px] lg:h-screen flex items-center justify-center bg-black overflow-hidden select-none mb-4 md:mb-6 lg:mb-8">
      
      {/* Texture noise background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015),transparent_70%)] pointer-events-none z-10"></div>
      
      {/* Grid line matrix for extreme high design quality */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:50px_50px] opacity-25 pointer-events-none z-10"></div>

      {/* Top right Hamburger Menu Icon Container */}
      <div className="absolute top-6 right-6 md:top-8 md:right-8 xl:top-12 xl:right-12 z-30">
        <button
          onClick={onOpenMenu}
          className="border border-[#E5B80B]/30 hover:border-[#E5B80B] p-3 md:p-4 rounded-xl hover:bg-black/60 transition-all cursor-pointer group flex flex-col items-end gap-1.5 w-12 h-12 md:w-14 md:h-14 items-center justify-center"
          id="hamburger-btn"
          aria-label="Open Menu"
        >
          <div className="w-5 md:w-6 h-[2px] bg-[#E5B80B] group-hover:w-4 transition-all duration-300"></div>
          <div className="w-4 md:w-5 h-[2px] bg-[#E5B80B] group-hover:w-6 transition-all duration-300"></div>
        </button>
      </div>

      {/* Main Full-Bleed Video Container (Occupies 100% of the block, no frames) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden bg-black group/video-view">
        
        {/* The MP4 video asset stretching perfectly to fill the right section */}
        <video
          ref={videoRef}
          src="/frets.mp4" // Update this path to your actual video file
          autoPlay
          loop
          muted
          playsInline
          poster="/path/to/poster-image.jpg" // Optional: add a poster image while video loads
          className="w-full h-full object-cover grayscale-[12%] brightness-[88%] scale-100 group-hover/video-view:scale-[1.03] transition-transform duration-[1500ms] ease-out select-none"
          aria-label="High fashion portrait video with floating elements"
        />

        {/* Dynamic Interactive Hotspots on top of video portrait */}
        {hotspots.map((spot) => (
          <div
            key={spot.id}
            className="absolute hidden sm:block pointer-events-auto z-20"
            style={{ left: spot.x, top: spot.y }}
          >
            {/* The pulsing indicator */}
            <button
              onMouseEnter={() => setHoveredHotspot(spot.id)}
              onMouseLeave={() => setHoveredHotspot(null)}
              className="w-6 h-6 rounded-full bg-[#E5B80B] flex items-center justify-center border border-black/80 shadow-md transform hover:scale-125 hover:rotate-12 active:scale-90 transition-all duration-300 cursor-help"
            >
              <span className="w-2 h-2 rounded-full bg-black animate-ping absolute"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-black relative z-10"></span>
            </button>

            {/* Hover card */}
            {hoveredHotspot === spot.id && (
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 bg-black/95 backdrop-blur-md border border-zinc-800 p-3 rounded-xl shadow-xl z-30 text-white animate-fade-in font-sans">
                <p className="text-xs font-bold text-[#E5B80B] flex items-center gap-1.5">
                  {spot.icon}
                  {spot.label}
                </p>
                <p className="text-[10px] text-zinc-400 mt-1 leading-normal font-light">
                  {spot.description}
                </p>
              </div>
            )}
          </div>
        ))}

        {/* Bottom edge shadow gradient */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-10"></div>
      </div>

    </div>
  );
};