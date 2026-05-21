import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { HeroLeft } from "./components/HeroLeft";
import { HeroRight } from "./components/HeroRight";
import { ManifestoSection } from "./components/ManifestoSection";
import { MarqueeSection } from "./components/MarqueeSection";
import { WorksSection } from "./components/WorksSection";
import { InteractiveCaseSection } from "./components/InteractiveCaseSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ServicesSection } from "./components/ServicesSection";
import { TeamSection } from "./components/TeamSection";
import { BlogSection } from "./components/BlogSection";
import { FooterSection } from "./components/FooterSection";
import { NavigationOverlay } from "./components/NavigationOverlay";
import { WorksDrawer } from "./components/WorksDrawer";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWorksOpen, setIsWorksOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#E5B80B] selection:text-black relative antialiased flex flex-col">
      
      {/* SECTION 1: HERO CONTAINER (Split Column Layout) */}
      <section className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-12 relative border-b border-zinc-900">
        {/* Left Column: Brand branding copy, ticker stats, and quick actions */}
        <div className="lg:col-span-5 xl:col-span-4 border-r border-zinc-950">
          <HeroLeft onOpenWorks={() => setIsWorksOpen(true)} />
        </div>

        {/* Right Column: Full-Bleed Portrait image of puffer jacket with floating cushions */}
        <div className="lg:col-span-7 xl:col-span-8 relative h-[600px] lg:h-auto">
          <HeroRight onOpenMenu={() => setIsMenuOpen(true)} />
        </div>
      </section>

      {/* SECTION 2: MANIFESTO (Fixed Parallax Background Image Block) */}
      <ManifestoSection />

      {/* SECTION 3: REPETITIVE INFINITE BRAND MARQUEE */}
      <MarqueeSection />

      {/* SECTION 3.5: WORKS GRID ARCHIVE AND TICKER SHOWCASE */}
      <WorksSection />

      {/* SECTION 4: INTERACTIVE CASE STUDY SLIDESHW (KRESNA, PANDAWA, SADEWA) */}
      <InteractiveCaseSection />

      {/* SECTION 4.5: SPECIALIZED INTERACTIVE SERVICES LIST */}
      <ServicesSection />

      {/* SECTION 4.8: MEET THE TEAM MEMBERS BLOCK */}
      <TeamSection />

      {/* SECTION 4.9: THE LATEST NEWS AND BLOG SECTION */}
      <BlogSection />

      {/* SECTION 5: THE CORE 'WHY US' SHOWCASE SECTION */}
      <WhyUsSection />

      {/* SECTION 6: THE FINAL INTERACTIVE CALL TO ACTION FOOTER */}
      <FooterSection />

      {/* Navigation Menu Fullscreen Overlay */}
      <NavigationOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onViewWorks={() => setIsWorksOpen(true)}
      />

      {/* Interactive Case Studies Portfolio Drawer */}
      <WorksDrawer
        isOpen={isWorksOpen}
        onClose={() => setIsWorksOpen(false)}
      />

    </main>
  );
}
