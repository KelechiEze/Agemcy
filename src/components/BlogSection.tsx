import React from "react";
import { ArrowUpRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: string;
  imageUrl: string;
  href: string;
}

export const BlogSection: React.FC = () => {
  const posts: BlogPost[] = [
    {
      id: "01",
      title: "How big brands win the competition",
      date: "Dec 16, 2025",
      category: "STRATEGY",
      imageUrl: "https://framerusercontent.com/images/SNlJE8sIzhIUvsTgr7lnnh4k7fY.jpeg?width=1280&height=896",
      href: "#news-brands-winning",
    },
    {
      id: "02",
      title: "Why Smart Brands Grow Faster Than the Rest",
      date: "Dec 16, 2025",
      category: "GROWTH",
      imageUrl: "https://framerusercontent.com/images/7VXh2I4LNsByXlMtQYtxm3x5R6o.jpeg?width=1680&height=2400",
      href: "#news-smart-growth",
    },
    {
      id: "03",
      title: "The Real Reason Big Brands Stay Ahead",
      date: "Dec 16, 2025",
      category: "INSIGHTS",
      imageUrl: "https://framerusercontent.com/images/eH0784jTygubQiIa8fvaNl3TUvw.jpeg?width=1856&height=2240",
      href: "#news-staying-ahead",
    },
  ];

  return (
    <section 
      id="blog" 
      className="relative w-full min-h-[550px] bg-[#000000] text-white border-b border-zinc-900 overflow-hidden select-none"
    >
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:50px_50px] opacity-10 pointer-events-none"></div>

      {/* TOP HEADER BLOCK */}
      <div className="w-full border-b border-zinc-900 py-10 px-6 sm:px-12 md:px-16 xl:px-24 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-[#030304]">
        
        {/* Sketch filter for the custom handwritten prefix label */}
        <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
          <defs>
            <filter id="framer-blog-turb" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.0133" numOctaves="4" seed="792" stitchTiles="stitch" />
              <feDisplacementMap in="SourceGraphic" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        <div className="space-y-2 text-left">
          <div 
            className="text-3xl sm:text-4xl text-[#E5B80B] tracking-normal inline-block select-none transform -rotate-3"
            style={{
              fontFamily: "'Reenie Beanie', cursive",
              filter: "url(#framer-blog-turb)",
            }}
          >
            Blog
          </div>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-white uppercase font-sans">
            latest news
          </h2>
        </div>

        {/* See More Interactive Button */}
        <a 
          href="#full-archives"
          className="group relative flex items-center justify-center gap-3 border border-zinc-900 bg-zinc-950 px-6 py-3 rounded-full hover:border-[#E5B80B] hover:bg-[#E5B80B]/5 transition-all duration-300 font-mono text-[11px] tracking-widest text-zinc-300 hover:text-[#E5B80B]"
        >
          {/* Subtle horizontal fill slide effect */}
          <span className="relative z-10">SEE MORE</span>
          <div className="p-1 rounded-full bg-zinc-900 border border-zinc-800 group-hover:bg-[#E5B80B]/10 group-hover:border-[#E5B80B]/20 transition-all">
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E5B80B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>

      </div>

      {/* ARTICLES WRAPPER */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-900">
        {posts.map((post, idx) => (
          <div 
            key={post.id}
            className="group relative flex flex-col justify-between border-r last:border-r-0 border-b md:border-b-0 border-zinc-900 p-6 sm:p-8 xl:p-12 bg-black min-h-[460px] cursor-pointer transition-colors duration-500 hover:bg-[#0c0c0d]"
          >
            {/* Top Border Indicator */}
            <div className="absolute top-0 inset-x-0 h-[1.5px] bg-[#E5B80B] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

            {/* Content Context */}
            <div className="space-y-6 text-left">
              {/* Image masked perspective box */}
              <div className="aspect-[16/11] rounded-2.5xl overflow-hidden relative border border-zinc-900 group-hover:border-zinc-800 bg-[#0d0d0e] shadow-inner mb-6">
                <img 
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transform duration-1000 scale-100 group-hover:scale-105 brightness-[0.85] group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Vignette visual finish shadow overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                  <span className="text-[9px] font-mono tracking-widest px-2 py-0.5 rounded-md bg-black/85 border border-zinc-900 text-[#E5B80B] font-bold">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#E5B80B]">({post.id})</span>
                <span className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase ml-3">
                  RAMA PUBLICATION
                </span>
                
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight group-hover:text-zinc-100 transition-colors">
                  {post.title}
                </h3>
              </div>
            </div>

            {/* Bottom meta stats row */}
            <div className="pt-6 border-t border-zinc-900 group-hover:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500 mt-6 select-none">
              <span className="tracking-widest capitalize font-bold text-zinc-400 group-hover:text-zinc-300">
                {post.date}
              </span>
              <div className="flex items-center gap-1 group-hover:text-[#E5B80B] transition-colors">
                <span className="text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-3 group-hover:translate-x-0">
                  READ CASE
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-[#E5B80B] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
