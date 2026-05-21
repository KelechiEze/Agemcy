import React from "react";
// @ts-ignore
import whyUsCubeImg from "../assets/images/why_us_cube_showcase_1779358764994.png";

export const WhyUsSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-[600px] lg:min-h-screen bg-black text-white grid grid-cols-1 lg:grid-cols-12 border-b border-zinc-900 overflow-hidden select-none">
      
      {/* Background Subtle Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:50px_50px] opacity-10 pointer-events-none"></div>

      {/* LEFT COLUMN: THE TEXT CONTENT CONTAINER */}
      <div className="lg:col-span-5 xl:col-span-4 border-r border-zinc-900 p-8 sm:p-12 md:p-16 xl:p-20 flex flex-col justify-center relative z-10 bg-[#070708] text-left">
        
        {/* Abstract back ambient glow */}
        <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full opacity-[0.03] filter blur-[120px] pointer-events-none bg-[#E5B80B]"></div>

        <div className="space-y-6 max-w-md">
          {/* Cursive "Why Us" handwritten label */}
          <div className="relative">
            <span 
              className="text-3xl sm:text-4xl text-[#E5B80B] tracking-wide block select-none transform -rotate-3 origin-left animate-pulse" 
              style={{ 
                fontFamily: "'Reenie Beanie', 'Dancing Script', 'Playfair Display', cursive, serif",
                fontWeight: 400
              }}
            >
              Why Us
            </span>
          </div>

          {/* Exact wording requested from reference image */}
          <h2 className="text-2xl sm:text-3xl xl:text-[35px] font-extrabold tracking-tight text-zinc-100 leading-[1.2] font-sans">
            With a decade of expertise, We crafts bold brands and high-impact digital experience that get results.
          </h2>

          {/* Luxury auxiliary subtitle text to enrich the architectural layout */}
          <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase pt-4 border-t border-zinc-900/60">
            // SOLUTIONS FOUNDED ON ABSOLUTE VISUAL DISCIPLINE
          </p>
        </div>

      </div>

      {/* RIGHT COLUMN: THE FULL-SCREEN IMAGE CONTAINER */}
      <div className="lg:col-span-7 xl:col-span-8 bg-[#040405] relative flex items-center justify-center overflow-hidden min-h-[400px] lg:min-h-0">
        
        {/* Soft atmospheric gradient lighting responding to the glowing cube render colors */}
        <div className="absolute inset-0 bg-radial-gradient from-orange-500/10 via-transparent to-transparent pointer-events-none opacity-60"></div>
        
        {/* Full-bleed responsive image wrapper */}
        <div className="w-full h-full relative flex items-center justify-center p-0 lg:p-8 xl:p-12">
          <div className="relative w-full h-full max-w-[1200px] aspect-video lg:aspect-auto xl:rounded-3xl overflow-hidden border border-zinc-900/60 shadow-2xl group">
            <img 
              src={whyUsCubeImg}
              alt="Glow cube neon moss render"
              className="w-full h-full object-cover transform duration-[2000ms] group-hover:scale-[1.03] brightness-95"
              referrerPolicy="no-referrer"
            />
            {/* Soft inner shadow shade overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>

            {/* Micro details pill */}
            <div className="absolute bottom-6 left-6 bg-black/85 backdrop-blur-md border border-zinc-900/80 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-mono tracking-wider text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5B80B] animate-ping"></span>
              <span>EST. 2016 // BRAND SPACE ACCELERATOR</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};
