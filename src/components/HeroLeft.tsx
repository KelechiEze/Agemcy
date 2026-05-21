import React, { useState, useEffect } from "react";
import { ArrowUpRight, Globe, AlertCircle } from "lucide-react";
import { RamaLogo } from "./RamaLogo";
import { WeAreSignature } from "./WeAreSignature";

interface HeroLeftProps {
  onOpenWorks: () => void;
}

interface HubInfo {
  city: string;
  countryCode: string;
  timezoneOffset: number; // relative to UTC in hours (e.g., Jakarta is +7)
  label: string;
}

export const HeroLeft: React.FC<HeroLeftProps> = ({ onOpenWorks }) => {
  const hubs: HubInfo[] = [
    { city: "Jakarta", countryCode: "ID", timezoneOffset: 7, label: "Jakarta, ID" },
    { city: "Tokyo", countryCode: "JP", timezoneOffset: 9, label: "Tokyo, JP" },
    { city: "London", countryCode: "UK", timezoneOffset: 1, label: "London, UK" },
    { city: "New York", countryCode: "US", timezoneOffset: -4, label: "New York, US" },
  ];

  const [activeHubIndex, setActiveHubIndex] = useState(0);
  const activeHub = hubs[activeHubIndex];
  const [timeStr, setTimeStr] = useState("2:30 PM");
  const [isOpenForProjects, setIsOpenForProjects] = useState(true);

  // Dynamic Ticking Clock aligned directly to GMT of the Active Hub
  useEffect(() => {
    const updateTime = () => {
      const utcDate = new Date();
      // Calculate local time for the selected hub based on timezoneOffset
      const utcMs = utcDate.getTime() + utcDate.getTimezoneOffset() * 60000;
      const hubLocalTime = new Date(utcMs + 3600000 * activeHub.timezoneOffset);

      let hours = hubLocalTime.getHours();
      const minutes = hubLocalTime.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // hour '0' should be '12'
      const minutesStr = minutes < 10 ? "0" + minutes : minutes;

      setTimeStr(`${hours}:${minutesStr} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [activeHub]);

  return (
    <div className="w-full h-full lg:h-screen flex flex-col justify-between p-6 sm:p-10 md:p-12 xl:p-16 text-white bg-black select-none relative overflow-hidden z-10 mb-4 md:mb-6 lg:mb-8">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-yellow-500/5 filter blur-[120px] pointer-events-none"></div>

      {/* Top Section: Logo & Status Tracker */}
      <div className="space-y-12">
        {/* Row 1: Logo */}
        <div className="flex items-center gap-2">
          <RamaLogo size={42} color="white" />
        </div>

        {/* Row 2: Double metadata status widgets */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Column A: Open for project tracker */}
          <div
            onClick={() => setIsOpenForProjects(!isOpenForProjects)}
            className="group cursor-pointer hover:bg-zinc-950 p-3 rounded-2xl border border-transparent hover:border-zinc-900 transition-all duration-300"
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  isOpenForProjects ? "bg-[#E5B80B] animate-pulse" : "bg-zinc-600"
                }`}
              ></span>
              <p className="text-xs font-semibold tracking-wide text-zinc-100 uppercase font-sans">
                {isOpenForProjects ? "Open for project" : "At Capacity"}
              </p>
            </div>
            <p className="text-[11px] text-zinc-500 font-mono mt-1 group-hover:text-zinc-400">
              Est. Jan '26
            </p>
          </div>

          {/* Column B: Dynamic timezone ticker widget */}
          <div
            onClick={() => setActiveHubIndex((prev) => (prev + 1) % hubs.length)}
            className="group cursor-pointer hover:bg-zinc-950 p-3 rounded-2xl border border-transparent hover:border-zinc-900 transition-all duration-300 relative"
          >
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-bold tracking-tight text-white font-mono transition-transform group-hover:scale-105">
                {timeStr}
              </p>
              <Globe className="w-3 h-3 text-zinc-600 group-hover:text-[#E5B80B] group-hover:rotate-45 transition-all" />
            </div>
            <p className="text-[11px] text-zinc-500 font-mono mt-1 group-hover:text-zinc-400">
              {activeHub.label}
            </p>

            {/* Quick click tooltip */}
            <div className="absolute -top-4 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900 text-[8px] font-mono text-[#E5B80B] py-0.5 px-1.5 rounded-md border border-zinc-800">
              CLICK TO SPIN HUB 🌐
            </div>
          </div>

        </div>
      </div>

      {/* Middle Section: Big Editorial Creative Agency copy */}
      <div className="my-12 md:my-16 lg:my-0 space-y-6">
        <div className="flex flex-wrap items-center">
          <WeAreSignature />
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.05] font-sans">
          Creative Agency for <br className="hidden md:inline" /> Bold Companies.
        </h1>

        <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed max-w-sm font-sans pt-2">
          An award-winning design studio sets brand apart from competition with stunning branding and websites.
        </p>
      </div>

      {/* Bottom Section: Our Works primary action banner */}
      <div className="w-full">
        <button
          onClick={onOpenWorks}
          className="w-full bg-[#E5B80B] hover:bg-[#F2C10F] active:bg-[#C9A00A] text-black font-bold py-4 px-6 md:py-4.5 rounded-xl xl:rounded-2xl flex items-center justify-between transition-all shadow-xl group cursor-pointer border border-yellow-400/10"
          id="our-works-btn"
          aria-label="View Our Works"
        >
          <span className="text-sm md:text-base tracking-wide font-bold">Our Works</span>
          <div className="bg-black/10 p-1 rounded-lg group-hover:bg-black/20 transition-colors">
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        </button>

        {/* Dynamic bottom branding marker */}
        <div className="mt-4 flex items-center gap-1.5 text-[9px] text-zinc-600 font-mono">
          <AlertCircle className="w-3 h-3 text-zinc-700" />
          <span>RAMA PLATFORM SPECIFICATION V3.4 // ACTIVE RUNTIME</span>
        </div>
      </div>

    </div>
  );
};