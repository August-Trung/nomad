"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function HeroSection({
  onNext,
}: {
  onNext: () => void;
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-4 md:px-8 py-20 z-10 select-none overflow-hidden">
      {/* Background Graphic Grid */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-20"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-3xl flex flex-col items-center z-10"
      >
        {/* Transparent Nomad Character Frame */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
          className="relative w-44 h-44 md:w-56 md:h-56 mb-8 hover:scale-105 transition-transform duration-300 pointer-events-auto"
        >
          {/* Avatar without background */}
          <Image
            src="/branding/avatar/avatar_nobg.png"
            alt="Nomad"
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Brand Logotype */}
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-widest font-heading neon-text-glow uppercase">
          AUGUST TRUNG
        </h2>

        {/* Slogan */}
        <p className="mt-4 text-xs md:text-sm font-semibold tracking-[0.4em] text-primary font-heading uppercase">
          BUILD TO LAST.
        </p>

        {/* Narrative Description */}
        <div className="mt-8 glass-panel border border-border p-6 rounded-xl max-w-xl text-sm md:text-base leading-relaxed text-muted font-sans shadow-glow">
          Welcome to <strong className="text-text font-bold">The Digital Journey</strong>. 
          I am a systems builder and creative developer. Join my digital companion 
          <strong className="text-primary font-semibold"> Nomad</strong> as we explore my journey, skills, and lab experiments.
        </div>

        {/* Interactive trigger */}
        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 pointer-events-auto flex flex-col items-center gap-2 group text-primary hover:text-text transition-colors duration-300 font-heading text-xs tracking-widest"
        >
          BEGIN EXPEDITION
          <ArrowDown className="w-5 h-5 animate-bounce group-hover:translate-y-1 transition-transform duration-300" />
        </motion.button>
      </motion.div>
    </div>
  );
}
