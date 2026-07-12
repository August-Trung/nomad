"use client";

import React, { useState, useEffect, useRef } from "react";
import LenisProvider from "@/components/custom/LenisProvider";
import WorldCanvas from "@/features/world-canvas/components/WorldCanvas";
import HUD from "@/features/navigation-hud/components/HUD";

// Sections imports
import HeroSection from "@/features/stage-hero/components/HeroSection";
import JourneyMapSection from "@/features/stage-hero/components/JourneyMapSection";
import TechLabSection from "@/features/stage-techlab/components/TechLabSection";
import ProjectsSection from "@/features/stage-projects/components/ProjectsSection";
import JournalSection from "@/features/stage-journal/components/JournalSection";
import SummitSection from "@/features/stage-hero/components/SummitSection";
import ContactSection from "@/features/stage-contact/components/ContactSection";

export default function Home() {
  const [currentStage, setCurrentStage] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Stage select scroll execution
  const handleStageSelect = (stageIndex: number) => {
    const targetElement = sectionRefs.current[stageIndex];
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Automatically detect active section based on scroll intersection
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Triggers when section is centered
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sectionRefs.current.indexOf(entry.target as HTMLDivElement);
          if (index !== -1) {
            setCurrentStage(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Copy ref values to local variable for cleanup safety
    const observedElements = [...sectionRefs.current];
    observedElements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observedElements.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <LenisProvider>
      <main className="relative bg-background min-h-screen w-full overflow-x-hidden text-text selection:bg-primary/30 selection:text-text">
        {/* WebGL R3F Canvas background */}
        <WorldCanvas currentStage={currentStage} />

        {/* Global HUD Layout controllers */}
        <HUD currentStage={currentStage} onStageSelect={handleStageSelect} />

        {/* Vertical Stages container */}
        <div className="flex flex-col w-full relative z-10">
          <div
            ref={(el) => { sectionRefs.current[0] = el; }}
            id="stage-0"
            className="w-full"
          >
            <HeroSection onNext={() => handleStageSelect(1)} />
          </div>

          <div
            ref={(el) => { sectionRefs.current[1] = el; }}
            id="stage-1"
            className="w-full"
          >
            <JourneyMapSection />
          </div>

          <div
            ref={(el) => { sectionRefs.current[2] = el; }}
            id="stage-2"
            className="w-full"
          >
            <TechLabSection />
          </div>

          <div
            ref={(el) => { sectionRefs.current[3] = el; }}
            id="stage-3"
            className="w-full"
          >
            <ProjectsSection />
          </div>

          <div
            ref={(el) => { sectionRefs.current[4] = el; }}
            id="stage-4"
            className="w-full"
          >
            <JournalSection />
          </div>

          <div
            ref={(el) => { sectionRefs.current[5] = el; }}
            id="stage-5"
            className="w-full"
          >
            <SummitSection />
          </div>

          <div
            ref={(el) => { sectionRefs.current[6] = el; }}
            id="stage-6"
            className="w-full pb-20 md:pb-0" // Add padding to avoid HUD overlay cutoff on small viewports
          >
            <ContactSection />
          </div>
        </div>
      </main>
    </LenisProvider>
  );
}
