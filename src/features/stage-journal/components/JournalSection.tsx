"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Calendar, ArrowUpRight } from "lucide-react";

interface PostData {
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  slug: string;
}

const POSTS: PostData[] = [
  {
    title: "Why Code Readability is More Critical Than Hype Frameworks",
    date: "July 10, 2026",
    readTime: "4 min read",
    excerpt: "Exploring the fundamentals of systems architecture and writing code that survives team scaling, updates, and maintenance cycles.",
    slug: "readability-over-hype",
  },
  {
    title: "Optimizing Next.js WebGL Bundles for Low-End Devices",
    date: "June 28, 2026",
    readTime: "6 min read",
    excerpt: "Practical tactics for dynamic imports, three.js canvas unmounting on responsive triggers, and reaching the targeted Lighthouse score.",
    slug: "optimizing-nextjs-webgl",
  },
  {
    title: "The Architecture Behind Local-First Synchronization",
    date: "May 15, 2026",
    readTime: "5 min read",
    excerpt: "Designing lightweight local SQLite synchronization endpoints that sync seamlessly with remote databases while keeping integrity intact.",
    slug: "local-first-sync",
  },
];

export default function JournalSection() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20 z-10 overflow-hidden">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-20"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        {/* Left Side: Mascot Reading */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative w-40 h-40 md:w-48 md:h-48 mb-6 hover:-rotate-3 transition-transform duration-300 pointer-events-auto">
            <Image
              src="/branding/stickers/nomad_reading.png"
              alt="Nomad Reading"
              fill
              className="object-contain"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> JOURNAL FOREST
          </h2>
          <p className="mt-4 text-sm text-muted max-w-sm leading-relaxed font-sans">
            Nomad pages through the logs. A collection of architectural thoughts, tutorials, and engineering notes.
          </p>
        </div>

        {/* Right Side: Blog list */}
        <div className="lg:col-span-8 space-y-4 max-h-[75vh] overflow-y-auto pr-2 md:pr-4 pointer-events-auto">
          {POSTS.map((post, idx) => (
            <motion.a
              href={`#journal-${post.slug}`}
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-card p-5 rounded-xl border border-border block group hover:border-primary/40 relative"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs text-muted mb-2 font-mono">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-primary/70" />
                  <span>{post.date}</span>
                </div>
                <span>{post.readTime}</span>
              </div>

              <h3 className="text-base md:text-lg font-bold font-heading text-text group-hover:text-primary transition-colors duration-300 flex items-center gap-1.5">
                {post.title}
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 text-primary" />
              </h3>

              <p className="mt-3 text-xs md:text-sm text-muted leading-relaxed font-sans line-clamp-2">
                {post.excerpt}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
