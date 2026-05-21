import React from "react";
// @ts-ignore
import bgImage from "../assets/images/rama_manifesto_bg_1779353929654.png";

export const ManifestoSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-between py-24 px-6 md:px-12 xl:px-24 overflow-hidden bg-black text-white select-none">
      
      {/* 
        Fixed parallax-style background image. 
        Note: bg-fixed works beautifully when scroll is smooth, 
        and we pair it with an elegant dark overlay for dramatic high-contrast.
      */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed bg-no-repeat transition-all duration-700 brightness-[35%] contrast-[110%] grayscale"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Extreme luxury tech grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-15 pointer-events-none"></div>

      {/* Vignette ambient glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black pointer-events-none"></div>

      {/* Top buffer so layout stays symmetrically balanced */}
      <div className="h-6 z-10" />

      {/* Center content containing the dramatic typography */}
      <div className="flex flex-col items-center justify-center max-w-4xl z-10 text-center space-y-4">
        
        {/* Decorative handwriting-style Manifesto header */}
        <div className="relative group select-none">
          <span 
            className="text-3xl md:text-4xl text-[#E5B80B] italic tracking-wide font-light lowercase transition-transform duration-300 block transform -rotate-2 hover:scale-105"
            style={{ fontFamily: "'Playfair Display', 'Georgia', cursive, serif" }}
          >
            Manifesto
          </span>
          {/* Subtle line decoration beneath */}
          <div className="w-12 h-[1px] bg-[#E5B80B]/60 mx-auto mt-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>

        {/* Huge vertical bold high-impact letters "NO BORING STUFF" */}
        <div className="leading-[0.85] tracking-[0.02em] font-extrabold flex flex-col text-center font-sans">
          <span className="text-[17vw] xs:text-[15vw] sm:text-[12vw] md:text-[8vw] lg:text-[7.5vw] xl:text-[7vw] font-black uppercase text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]">
            NO
          </span>
          <span className="text-[17vw] xs:text-[15vw] sm:text-[12vw] md:text-[8vw] lg:text-[7.5vw] xl:text-[7vw] font-black uppercase text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]">
            BORING
          </span>
          <span className="text-[17vw] xs:text-[15vw] sm:text-[12vw] md:text-[8vw] lg:text-[7.5vw] xl:text-[7vw] font-black uppercase text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]">
            STUFF
          </span>
        </div>

      </div>

      {/* Bottom section showing the unique perspective copy centered */}
      <div className="max-w-md z-10 text-center space-y-3 px-4">
        <p className="text-zinc-200 text-sm md:text-base font-medium tracking-tight leading-relaxed max-w-xs mx-auto drop-shadow-md">
          We bring unique perspective to you to stand out among the crowd.
        </p>
        
        <div className="pt-2 flex items-center justify-center gap-1.5 opacity-30">
          <span className="w-1 h-1 rounded-full bg-white"></span>
          <span className="w-1 h-1 rounded-full bg-white"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B80B]"></span>
        </div>
      </div>

    </section>
  );
};
