"use client";

import React, { useEffect, useState } from "react";
import {
  Home,
  Map,
  Cpu,
  FolderGit2,
  BookOpen,
  Trophy,
  Flame,
  Terminal,
} from "lucide-react";

interface HUDProps {
  currentStage: number;
  onStageSelect: (stageIndex: number) => void;
}

const STAGES = [
  { name: "Home Base", icon: Home, coords: "SEC-01 // HOME_BASE" },
  { name: "Journey Map", icon: Map, coords: "SEC-02 // JOURNEY_MAP" },
  { name: "Tech Lab", icon: Cpu, coords: "SEC-03 // TECH_LAB" },
  { name: "Project City", icon: FolderGit2, coords: "SEC-04 // PROJECT_CITY" },
  { name: "Journal Forest", icon: BookOpen, coords: "SEC-05 // JOURNAL_FOREST" },
  { name: "Summit", icon: Trophy, coords: "SEC-06 // SUMMIT_POINT" },
  { name: "Contact Camp", icon: Flame, coords: "SEC-07 // CONTACT_CAMP" },
];

export default function HUD({ currentStage, onStageSelect }: HUDProps) {
  const [typedCoords, setTypedCoords] = useState("");
  const targetCoords = STAGES[currentStage]?.coords || "";

  // Dynamic coordinates typing effect
  useEffect(() => {
    let index = 0;
    setTypedCoords("");
    const interval = setInterval(() => {
      if (index < targetCoords.length) {
        setTypedCoords((prev) => prev + targetCoords.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [targetCoords]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-40 select-none flex flex-col justify-between p-4 md:p-6 lg:p-8 font-heading">
      {/* Top Banner Row */}
      <div className="flex justify-between items-start w-full">
        {/* Top Left: Brand Logo */}
        <div className="pointer-events-auto flex items-center gap-3 bg-background/30 backdrop-blur-md border border-border p-3 rounded-lg shadow-glow">
          <Terminal className="w-5 h-5 text-primary animate-pulse" />
          <div>
            <h1 className="text-sm md:text-base tracking-widest text-text font-bold">
              NOMAD
            </h1>
            <p className="text-[10px] text-primary tracking-wider font-sans uppercase">
              The Cyber Turtle
            </p>
          </div>
        </div>

        {/* Top Right: Dynamic GPS Coordinates / Status */}
        <div className="pointer-events-auto flex items-center bg-background/30 backdrop-blur-md border border-border p-3 rounded-lg text-right">
          <div className="text-[10px] md:text-xs font-mono tracking-wider">
            <span className="text-muted mr-2">SYS_COORD:</span>
            <span className="text-primary font-bold">{typedCoords}</span>
            <span className="animate-pulse ml-0.5">_</span>
          </div>
        </div>
      </div>

      {/* Bottom Interface Row */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 w-full">
        {/* Bottom Left: Journey Dashboard Controllers */}
        <div className="pointer-events-auto flex items-center gap-2 bg-background/40 backdrop-blur-lg border border-border p-2 md:p-3 rounded-xl shadow-glow overflow-x-auto max-w-full">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = currentStage === idx;
            return (
              <button
                key={idx}
                onClick={() => onStageSelect(idx)}
                className={`relative p-2 md:p-3 rounded-lg border transition-all duration-300 flex items-center justify-center group ${
                  isActive
                    ? "bg-primary/20 border-primary text-primary shadow-glow"
                    : "bg-surface/50 border-border text-muted hover:border-primary/50 hover:text-text"
                }`}
                title={stage.name}
              >
                <Icon className="w-4 h-4 md:w-5 h-5" />
                {/* Floating tooltip */}
                <span className="absolute bottom-full mb-2 bg-surface border border-border text-[10px] px-2 py-1 rounded text-text font-sans opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 whitespace-nowrap z-50">
                  {stage.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Right: Mock System Diagnostics (Lighthouse Target 95+) */}
        <div className="pointer-events-auto bg-background/30 backdrop-blur-md border border-border p-3 rounded-lg flex items-center gap-4 text-xs font-mono">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              STATUS: SECURE
            </div>
            <div className="text-[10px] text-muted font-sans mt-0.5">
              FPS: 60 // LH: 99+
            </div>
          </div>
          <div className="w-9 h-9 rounded-full border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold text-emerald-400 bg-emerald-500/10 shadow-glow">
            99
          </div>
        </div>
      </div>
    </div>
  );
}
