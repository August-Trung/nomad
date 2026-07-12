"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LenisProvider from "@/components/custom/LenisProvider";
import WorldCanvas from "@/features/world-canvas/components/WorldCanvas";
import HUD from "@/features/navigation-hud/components/HUD";

// World State and Engine imports
import {
  SCENE_REGISTRY,
  getInitialWorldState,
  getLocationById,
  type WorldState,
} from "@/lib/world";
import { WorldEngine } from "@/lib/world-engine";

// Sections imports
import HeroSection from "@/features/stage-hero/components/HeroSection";
import JourneyMapSection from "@/features/stage-hero/components/JourneyMapSection";
import TechLabSection from "@/features/stage-techlab/components/TechLabSection";
import ProjectsSection from "@/features/stage-projects/components/ProjectsSection";
import JournalSection from "@/features/stage-journal/components/JournalSection";
import SummitSection from "@/features/stage-hero/components/SummitSection";
import ContactSection from "@/features/stage-contact/components/ContactSection";

export default function Home() {
  // Initialize the central World State (Source of Truth)
  const [worldState, setWorldState] = useState<WorldState>(() =>
    getInitialWorldState("base-camp")
  );

  // Initialize the World Engine once on mount using a Ref container
  const worldEngineRef = React.useRef<WorldEngine | null>(null);
  if (!worldEngineRef.current) {
    worldEngineRef.current = new WorldEngine(worldState, (nextState) => {
      setWorldState(nextState);
    });
  }
  const worldEngine = worldEngineRef.current;

  // Hook up event listeners for architecture logs verification
  useEffect(() => {
    const handleEnter = (data: any) =>
      console.log(`[World Event] LOCATION_ENTER: ${data?.title}`);
    const handleExit = (data: any) =>
      console.log(`[World Event] LOCATION_EXIT: ${data?.title}`);
    const handleTransitionStart = (data: any) =>
      console.log(`[World Event] TRANSITION_STARTED: ${data?.from} -> ${data?.to}`);
    const handleTransitionFinish = (data: any) =>
      console.log(`[World Event] TRANSITION_FINISHED: ${data?.title}`);

    worldEngine.addEventListener("LOCATION_ENTER", handleEnter);
    worldEngine.addEventListener("LOCATION_EXIT", handleExit);
    worldEngine.addEventListener("TRANSITION_STARTED", handleTransitionStart);
    worldEngine.addEventListener("TRANSITION_FINISHED", handleTransitionFinish);

    return () => {
      worldEngine.removeEventListener("LOCATION_ENTER", handleEnter);
      worldEngine.removeEventListener("LOCATION_EXIT", handleExit);
      worldEngine.removeEventListener("TRANSITION_STARTED", handleTransitionStart);
      worldEngine.removeEventListener("TRANSITION_FINISHED", handleTransitionFinish);
    };
  }, [worldEngine]);

  // Compatibility Layer: currentStage maps directly from worldState.currentLocation slug
  const currentStage = SCENE_REGISTRY.findIndex(
    (loc) => loc.slug === worldState.currentLocation
  );

  // Transition handler invoking World Engine API
  const handleStageSelect = (stageIndex: number) => {
    const destination = getLocationById(stageIndex);
    if (!destination) return;

    // Dispatch transition to the World Engine
    worldEngine.changeLocation(destination.slug);
  };

  return (
    <LenisProvider>
      <main className="relative bg-background h-screen w-full overflow-hidden text-text selection:bg-primary/30 selection:text-text">
        {/* WebGL R3F Canvas background */}
        <WorldCanvas currentStage={currentStage} />

        {/* Global HUD Layout controllers */}
        <HUD currentStage={currentStage} onStageSelect={handleStageSelect} />

        {/* Scene Manager Active Stage view */}
        <div className="relative w-full h-full z-10 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {currentStage === 0 && (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                <HeroSection onNext={() => handleStageSelect(1)} />
              </motion.div>
            )}

            {currentStage === 1 && (
              <motion.div
                key="journey"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                <JourneyMapSection />
              </motion.div>
            )}

            {currentStage === 2 && (
              <motion.div
                key="techlab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                <TechLabSection />
              </motion.div>
            )}

            {currentStage === 3 && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                <ProjectsSection />
              </motion.div>
            )}

            {currentStage === 4 && (
              <motion.div
                key="journal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                <JournalSection />
              </motion.div>
            )}

            {currentStage === 5 && (
              <motion.div
                key="summit"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                <SummitSection />
              </motion.div>
            )}

            {currentStage === 6 && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center pb-20 md:pb-0"
              >
                <ContactSection />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </LenisProvider>
  );
}
