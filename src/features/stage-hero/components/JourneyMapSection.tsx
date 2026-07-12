"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Milestone, ChevronRight } from "lucide-react";

interface MilestoneData {
  year: string;
  title: string;
  company: string;
  description: string;
}

const MILESTONES: MilestoneData[] = [
  {
    year: "2021 - 2022",
    title: "System Engineer Junior",
    company: "CoreTech Labs",
    description: "Built scalable web backends, resolved database bottlenecks, and configured continuous delivery pipelines.",
  },
  {
    year: "2023 - 2024",
    title: "Creative Tech Architect",
    company: "CyberSpace Agency",
    description: "Designed immersive interactive layouts using WebGL and performance-oriented design frameworks.",
  },
  {
    year: "2025 - Present",
    title: "Lead Software Architect",
    company: "Freelance / Open Source",
    description: "Designing high-performance systems and bespoke interactive products that are built to last.",
  },
];

export default function JourneyMapSection() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20 z-10 overflow-hidden">
      {/* Background overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-20"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        {/* Left Side: Character description */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative w-40 h-40 md:w-48 md:h-48 mb-6 hover:rotate-3 transition-transform duration-300 pointer-events-auto">
            <Image
              src="/branding/stickers/nomad_thinking.png"
              alt="Nomad thinking"
              fill
              className="object-contain"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary flex items-center gap-2">
            <Milestone className="w-6 h-6" /> JOURNEY MAP
          </h2>
          <p className="mt-4 text-sm text-muted max-w-sm leading-relaxed font-sans">
            Nomad tracks the milestones. Every location on the map represents a chapter of engineering growth and solved challenges.
          </p>
        </div>

        {/* Right Side: Timeline steps */}
        <div className="lg:col-span-8 space-y-6 max-h-[70vh] overflow-y-auto pr-2 md:pr-4 pointer-events-auto">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="glass-card p-6 rounded-xl border border-border flex items-start gap-4 relative group"
            >
              {/* Year badge */}
              <div className="bg-primary/10 border border-primary/20 text-primary font-heading text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-lg tracking-wider whitespace-nowrap shadow-glow">
                {item.year}
              </div>

              {/* Detail content */}
              <div>
                <h3 className="text-base md:text-lg font-bold font-heading text-text flex items-center gap-1 group-hover:text-primary transition-colors duration-300">
                  {item.title} <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </h3>
                <h4 className="text-xs text-primary/70 font-sans font-medium mt-0.5">
                  {item.company}
                </h4>
                <p className="mt-3 text-xs md:text-sm text-muted leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
