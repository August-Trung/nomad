"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, ExternalLink, Github, X, Eye } from "lucide-react";

interface ProjectData {
  title: string;
  category: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
}

const PROJECTS: ProjectData[] = [
  {
    title: "The Digital Journey",
    category: "Creative Dev",
    tagline: "Story-driven, gamified portfolio architecture.",
    description: "An immersive creative portfolio utilizing WebGL backgrounds, scroll coordination, and detailed character assets. Lighthouse audited for top performance.",
    tech: ["Next.js 15", "React Three Fiber", "GSAP", "TailwindCSS"],
    github: "https://github.com",
    demo: "https://google.com",
    image: "/assets/illustrations/nomad_city_working.png",
  },
  {
    title: "Rust Engine WASM",
    category: "System Dev",
    tagline: "Fast mathematical parsing tool built in Rust.",
    description: "A fast math expression parser built in Rust and compiled to WebAssembly, providing native execution speeds directly in client browser engines.",
    tech: ["Rust", "WASM", "TypeScript", "Webpack"],
    github: "https://github.com",
    demo: "https://google.com",
    image: "/assets/backgrounds/hud_background.png",
  },
  {
    title: "Nomad Analytics DB",
    category: "Database Dev",
    tagline: "SQLite real-time data sync middleware.",
    description: "Lightweight syncer middleware that translates local SQLite storage structures directly to cloud PostgreSQL endpoints with collision resolve triggers.",
    tech: ["Node.js", "SQLite", "PostgreSQL", "Docker"],
    github: "https://github.com",
    demo: "https://google.com",
    image: "/assets/backgrounds/hud_background_character.png",
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20 z-10 overflow-hidden">
      {/* Background Graphic */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-15"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <div className="max-w-6xl w-full flex flex-col z-10">
        {/* Header Title block */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary flex items-center gap-2">
              <FolderGit2 className="w-7 h-7" /> PROJECT CITY
            </h2>
            <p className="mt-2 text-sm text-muted max-w-md font-sans">
              Explore the sectors. Nomad verifies each build. Click a card to read full specs from the catalog.
            </p>
          </div>
          <div className="relative w-28 h-28 hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <Image
              src="/branding/stickers/nomad_deploy.png"
              alt="Nomad Deploy"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Responsive Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pointer-events-auto">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glass-card rounded-xl border border-border overflow-hidden flex flex-col justify-between group h-full hover:border-primary/30"
            >
              {/* Thumbnail Container */}
              <div className="relative w-full h-44 bg-surface overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
                <span className="absolute top-3 left-3 bg-primary/20 border border-primary/30 text-primary font-heading text-[9px] font-bold px-2 py-0.5 rounded tracking-widest uppercase shadow-glow">
                  {project.category}
                </span>
              </div>

              {/* Text metadata */}
              <div className="p-5 flex-grow">
                <h3 className="text-base md:text-lg font-bold font-heading text-text group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-xs text-primary/70 font-sans mt-0.5 font-medium">
                  {project.tagline}
                </p>
                <p className="mt-3 text-xs md:text-sm text-muted leading-relaxed font-sans line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Footer action trigger */}
              <div className="p-5 pt-0 border-t border-border/30 flex justify-between items-center mt-auto">
                <div className="flex gap-2.5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted hover:text-primary transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted hover:text-primary transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-heading font-semibold text-primary hover:text-text flex items-center gap-1 transition-colors duration-200"
                >
                  <Eye className="w-3.5 h-3.5" /> DECRYPT
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decrypt Dialog Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4">
            {/* Backdrop click dismiss */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md pointer-events-auto"
            />

            {/* Popup Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl bg-surface border border-border p-6 rounded-xl shadow-glow z-10 pointer-events-auto max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-muted hover:text-text transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[10px] text-primary tracking-widest font-heading font-bold uppercase">
                {selectedProject.category} {"// PROJECT_LOG"}
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-heading text-text mt-1 border-b border-border/50 pb-2">
                {selectedProject.title}
              </h3>

              <div className="mt-4 relative w-full h-48 rounded-lg overflow-hidden bg-background">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover opacity-70"
                />
              </div>

              <p className="mt-4 text-xs md:text-sm text-muted leading-relaxed font-sans">
                {selectedProject.description}
              </p>

              {/* Technologies */}
              <div className="mt-5">
                <h4 className="text-[10px] text-primary tracking-widest font-heading font-bold uppercase mb-2">
                  COMPILATION_TAGS
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, i) => (
                    <span
                      key={i}
                      className="bg-background border border-border text-muted text-[10px] font-mono px-2 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer action links */}
              <div className="mt-6 pt-4 border-t border-border flex justify-end gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-background border border-border hover:border-primary/50 text-text hover:text-primary transition-all duration-200 flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-bold"
                >
                  <Github className="w-4 h-4" /> SOURCE
                </a>
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-primary hover:bg-primary/80 text-background flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-bold shadow-glow"
                >
                  <ExternalLink className="w-4 h-4" /> LIVE DEMO
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
