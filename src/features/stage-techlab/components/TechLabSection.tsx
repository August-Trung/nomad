"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, Database, Network } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  skills: { name: string; level: number; info: string }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Core Frontend",
    icon: Terminal,
    skills: [
      { name: "Next.js / React", level: 95, info: "Next.js 15 App Router, Server Components, and optimized rendering." },
      { name: "TypeScript", level: 90, info: "Strict typing systems, conditional mappings, and codebase safety." },
      { name: "TailwindCSS", level: 95, info: "Utility-first responsive layouts, themes, and CSS grids." },
      { name: "WebGL / R3F", level: 85, info: "Three.js particle networks, wireframes, and rendering shaders." },
    ],
  },
  {
    title: "System Backend",
    icon: Database,
    skills: [
      { name: "Node.js / Bun", level: 90, info: "High concurrency API endpoints, express engines, and microservices." },
      { name: "Rust", level: 75, info: "Fast memory-safe system utilities, WASM bridges, and custom parsers." },
      { name: "SQL (PostgreSQL / SQLite)", level: 85, info: "Optimized complex schema structures, indexing, and procedures." },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Network,
    skills: [
      { name: "Docker", level: 80, info: "Containerizing services, environment isolation, and swarm setups." },
      { name: "CI / CD Pipelines", level: 85, info: "Automated GitHub Actions, testing scripts, and cloud deployments." },
    ],
  },
];

export default function TechLabSection() {
  const [activeSkill, setActiveSkill] = useState<{ name: string; info: string } | null>(null);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20 z-10 overflow-hidden">
      {/* Background HUD Grid */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-20"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        {/* Left column: Mascot coding and explanation */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative w-40 h-40 md:w-48 md:h-48 mb-6 hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <Image
              src={activeSkill ? "/branding/stickers/nomad_learning.png" : "/branding/stickers/nomad_coding.png"}
              alt="Nomad coding"
              fill
              className="object-contain animate-pulse"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary flex items-center gap-2">
            <Cpu className="w-6 h-6 animate-spin-slow" /> TECH LAB
          </h2>
          <p className="mt-4 text-sm text-muted max-w-sm leading-relaxed font-sans">
            Nomad compiles the tech stack. Hover/click on any skill chip below to read details from the compiler.
          </p>

          {/* Dynamic Console detail box */}
          <div className="mt-6 w-full max-w-sm h-32 glass-panel border border-border p-4 rounded-xl text-left font-mono text-xs flex flex-col justify-between select-none">
            <div className="text-[10px] text-primary/70 border-b border-border pb-1 flex justify-between items-center">
              <span>CONSOLE_DECOMPILER v1.0</span>
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            </div>
            <AnimatePresence mode="wait">
              {activeSkill ? (
                <motion.div
                  key={activeSkill.name}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-2 text-muted leading-relaxed"
                >
                  <strong className="text-text">{activeSkill.name}:</strong> {activeSkill.info}
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-muted/50 italic flex items-center justify-center h-full"
                >
                  awaiting_input...
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right column: Skill categories */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 pointer-events-auto max-h-[75vh] overflow-y-auto pr-2">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const Icon = category.icon;
            return (
              <div
                key={catIdx}
                className="glass-card p-6 rounded-xl border border-border"
              >
                <h3 className="text-base md:text-lg font-bold font-heading text-text flex items-center gap-2 mb-4 border-b border-border/50 pb-2">
                  <Icon className="w-5 h-5 text-primary" /> {category.title}
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIdx) => (
                    <button
                      key={skillIdx}
                      onMouseEnter={() => setActiveSkill({ name: skill.name, info: skill.info })}
                      onMouseLeave={() => setActiveSkill(null)}
                      onClick={() => setActiveSkill({ name: skill.name, info: skill.info })}
                      className="glass-card px-3 py-2 rounded-lg border border-border hover:border-primary/50 text-xs md:text-sm font-sans font-medium hover:text-primary transition-all duration-200 flex items-center gap-3 relative overflow-hidden group"
                    >
                      <span>{skill.name}</span>
                      <span className="text-[10px] text-primary/60 font-mono">
                        {skill.level}%
                      </span>
                      {/* Interactive percentage bar overlay */}
                      <span 
                        className="absolute bottom-0 left-0 h-0.5 bg-primary/40 transition-all duration-300"
                        style={{ width: `${skill.level}%` }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
