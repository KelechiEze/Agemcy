import React from "react";

export const MarqueeSection: React.FC = () => {
  // We repeat the item sequence to create a perfectly continuous flow.
  // Each track-loop contains multiple elements, duplicated to fill the viewport and wrap seamlessly.
  const items = Array(6).fill([
    { text: "WORKS", number: "(03)" },
  ]);

  return (
    <section className="relative w-full bg-[#050505] py-14 overflow-hidden border-t border-b border-zinc-900 select-none">
      {/* Dark vignette ends */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

      {/* Extreme luxury grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none"></div>

      {/* Scrolling container */}
      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="flex gap-16 md:gap-24 items-center animate-marquee min-w-max">
          
          {/* Loop Set 1 */}
          {items.map((_, i) => (
            <React.Fragment key={`set1-${i}`}>
              <div className="flex items-baseline gap-2 text-white">
                <span className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight font-sans text-zinc-100 uppercase select-none">
                  WORKS
                </span>
                <span className="text-zinc-600 font-mono text-xs sm:text-sm font-semibold select-none">
                  (03)
                </span>
              </div>
              
              {/* Specialized "Top Picks" Handwritten signature vector */}
              <div className="flex flex-col items-center justify-center transform -rotate-6 select-none">
                <svg
                  viewBox="0 0 100 55"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 sm:h-12 w-auto"
                >
                  <text
                    x="50%"
                    y="45%"
                    textAnchor="middle"
                    fill="#E5B80B"
                    fontSize="22"
                    fontWeight="bold"
                    fontStyle="italic"
                    letterSpacing="0.05em"
                    style={{ fontFamily: "'Playfair Display', cursive, serif" }}
                  >
                    Top
                  </text>
                  <text
                    x="50%"
                    y="90%"
                    textAnchor="middle"
                    fill="#E5B80B"
                    fontSize="24"
                    fontWeight="extrabold"
                    fontStyle="italic"
                    letterSpacing="0.05em"
                    className="italic font-light lowercase"
                    style={{ fontFamily: "'Playfair Display', cursive, serif" }}
                  >
                    Picks
                  </text>
                </svg>
              </div>
            </React.Fragment>
          ))}

          {/* Loop Set 2 (To achieve infinite seamless looping) */}
          {items.map((_, i) => (
            <React.Fragment key={`set2-${i}`}>
              <div className="flex items-baseline gap-2 text-white">
                <span className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight font-sans text-zinc-100 uppercase select-none">
                  WORKS
                </span>
                <span className="text-zinc-600 font-mono text-xs sm:text-sm font-semibold select-none">
                  (03)
                </span>
              </div>
              
              <div className="flex flex-col items-center justify-center transform -rotate-6 select-none">
                <svg
                  viewBox="0 0 100 55"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 sm:h-12 w-auto"
                >
                  <text
                    x="50%"
                    y="45%"
                    textAnchor="middle"
                    fill="#E5B80B"
                    fontSize="22"
                    fontWeight="bold"
                    fontStyle="italic"
                    letterSpacing="0.05em"
                    style={{ fontFamily: "'Playfair Display', cursive, serif" }}
                  >
                    Top
                  </text>
                  <text
                    x="50%"
                    y="90%"
                    textAnchor="middle"
                    fill="#E5B80B"
                    fontSize="24"
                    fontWeight="extrabold"
                    fontStyle="italic"
                    letterSpacing="0.05em"
                    className="italic font-light lowercase"
                    style={{ fontFamily: "'Playfair Display', cursive, serif" }}
                  >
                    Picks
                  </text>
                </svg>
              </div>
            </React.Fragment>
          ))}

        </div>
      </div>
    </section>
  );
};
