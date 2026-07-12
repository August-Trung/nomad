"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Coffee, Star, ShieldCheck } from "lucide-react";

interface StatItem {
  icon: React.ComponentType<any>;
  label: string;
  value: string;
}

const STATS: StatItem[] = [
  { icon: CheckCircle2, label: "COMMITTED BUILDS", value: "24+" },
  { icon: Star, label: "CONTRIBUTIONS", value: "850+" },
  { icon: ShieldCheck, label: "TEST COVERAGE", value: "98%" },
  { icon: Coffee, label: "COFFEE FUEL", value: "350L" },
];

export default function SummitSection() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20 z-10 overflow-hidden">
      {/* Background Graphic */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-20"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        {/* Left Side: Mascot celebrating summit */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative w-40 h-40 md:w-48 md:h-48 mb-6 hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <Image
              src="/branding/stickers/nomad_success.png"
              alt="Nomad Success"
              fill
              className="object-contain"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary flex items-center gap-2">
            <Award className="w-6 h-6 animate-pulse" /> SUMMIT METRICS
          </h2>
          <p className="mt-4 text-sm text-muted max-w-sm leading-relaxed font-sans">
            Nomad reaches the summit. The statistics page showing system milestones, code coverage metrics, and build compliance scores.
          </p>
        </div>

        {/* Right Side: Stats visual cards */}
        <div className="lg:col-span-8 grid grid-cols-2 gap-4 pointer-events-auto">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass-card p-6 rounded-xl border border-border flex flex-col items-center justify-center text-center shadow-glow hover:border-primary/30"
              >
                <div className="p-3 bg-primary/10 rounded-full border border-primary/20 mb-3">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-2xl md:text-4xl font-extrabold font-heading text-text tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[9px] md:text-[10px] text-muted tracking-widest font-heading font-bold uppercase mt-1">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
