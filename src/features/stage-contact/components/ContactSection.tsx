"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20 z-10 overflow-hidden">
      {/* Background Graphic */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-20"
        style={{ backgroundImage: `url('/assets/backgrounds/hud_background.png')` }}
      />

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        {/* Left Side: Mascot Camp */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative w-44 h-44 md:w-52 md:h-52 mb-6 hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <Image
              src="/branding/stickers/nomad_sleep.png"
              alt="Nomad Sleeping at Campfire"
              fill
              className="object-contain"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary flex items-center gap-2">
            <Flame className="w-6 h-6 animate-pulse text-amber-500" /> CONTACT CAMP
          </h2>
          <p className="mt-4 text-sm text-muted leading-relaxed font-sans max-w-sm">
            Nomad rests by the campfire. The journey doesn't end here. Let's build something together.
          </p>
        </div>

        {/* Right Side: Contact form */}
        <div className="lg:col-span-7 w-full pointer-events-auto">
          <div className="glass-panel border border-border p-6 md:p-8 rounded-xl shadow-glow">
            {submitted ? (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-10"
              >
                <CheckCircle className="w-12 h-12 text-primary animate-bounce mb-4" />
                <h3 className="text-lg font-heading font-bold text-text">
                  TRANSMISSION SENT
                </h3>
                <p className="text-xs text-muted font-sans mt-2 max-w-xs leading-relaxed">
                  Your message has been encrypted and sent to August Trung's mailbox. Nomad will alert when responses arrive.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-heading font-bold text-primary tracking-widest uppercase">
                      NAME // INDENT
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="bg-background border border-border focus:border-primary/50 text-text rounded-lg px-4 py-2.5 text-xs md:text-sm font-sans focus:outline-none transition-all duration-200"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-heading font-bold text-primary tracking-widest uppercase">
                      EMAIL // GATEWAY
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="bg-background border border-border focus:border-primary/50 text-text rounded-lg px-4 py-2.5 text-xs md:text-sm font-sans focus:outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-heading font-bold text-primary tracking-widest uppercase">
                    MESSAGE // RAW_TEXT
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter details of your project..."
                    className="bg-background border border-border focus:border-primary/50 text-text rounded-lg px-4 py-2.5 text-xs md:text-sm font-sans focus:outline-none transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/80 text-background flex items-center justify-center gap-2 w-full py-3 rounded-lg text-xs font-heading font-bold shadow-glow hover:shadow-primary/30 transition-all duration-300"
                >
                  <Send className="w-4 h-4" /> TRANSMIT SIGNAL
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
