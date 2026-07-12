"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  { text: "SIGNAL DETECTED // SYNCING CORRELATION GRID...", delay: 200 },
  { text: "ESTABLISHING SECURE GATEWAY TUNNEL...", delay: 800 },
  { text: "NOMAD CORE_OS v0.1.0 ONLINE // SEC-01 READY", delay: 1400 },
  { text: "CALIBRATING WebGL PARTICLE FIELD MATRIX...", delay: 2000 },
  { text: "SYNCING SIGNAL EMITTERS // DECRYPT STATUS: SECURE", delay: 2600 },
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // 1. Progress percentage loader
    const percentInterval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(percentInterval);
          return 100;
        }
        return prev + 4;
      });
    }, 120);

    // 2. Typing log lines sequentially
    const timeouts = BOOT_LOGS.map((item) => {
      return setTimeout(() => {
        setLogs((prev) => [...prev, item.text]);
      }, item.delay);
    });

    // 3. Complete sequence trigger
    const completeTimeout = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 500); // Wait for fade-out exit animation
    }, 3600);

    return () => {
      clearInterval(percentInterval);
      timeouts.forEach(clearTimeout);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 w-full h-full bg-[#0F1115] z-50 flex flex-col justify-between p-6 md:p-12 font-mono text-xs select-none"
        >
          {/* Top Panel: Scanner grid indicator */}
          <div className="flex justify-between items-start text-[10px] text-primary/60">
            <div>
              <p>SYS_STATUS: CALIBRATING</p>
              <p>GPS_BOUNDS: [Unknown]</p>
            </div>
            <div className="text-right">
              <p>TRANSCEIVER: INBOUND</p>
              <p>SIGNAL_SYNC: PENDING</p>
            </div>
          </div>

          {/* Central Panel: System Boot Console */}
          <div className="flex flex-col items-center gap-6 max-w-lg mx-auto text-left w-full">
            <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 p-4 rounded-lg w-full shadow-glow">
              <Terminal className="w-6 h-6 text-primary animate-pulse" />
              <div>
                <h2 className="text-sm font-heading font-bold text-text tracking-widest">
                  NOMAD EXPEDITION OS
                </h2>
                <p className="text-[10px] text-primary/80 uppercase">
                  Terminal Boot Sequence
                </p>
              </div>
            </div>

            {/* Log streams terminal display */}
            <div className="w-full h-40 bg-black/40 border border-border p-4 rounded-lg flex flex-col gap-2 overflow-y-auto text-[10px] md:text-xs">
              {logs.map((log, idx) => (
                <div key={idx} className="flex gap-2 items-start text-primary">
                  <span className="text-primary/40 font-bold select-none">&gt;</span>
                  <span className="leading-relaxed">{log}</span>
                </div>
              ))}
              {percent < 100 && (
                <div className="flex gap-1 items-center text-primary/60">
                  <span className="animate-pulse">■</span>
                  <span>SYNCING_GRID...</span>
                </div>
              )}
            </div>

            {/* Visual loader progress bar */}
            <div className="w-full flex flex-col gap-1">
              <div className="flex justify-between text-[10px] text-primary/80">
                <span>SYSTEM_COMPILE:</span>
                <span>{percent}%</span>
              </div>
              <div className="w-full h-1 bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Panel: Copyright / Safety constraint warnings */}
          <div className="flex justify-between items-end text-[10px] text-muted">
            <p>© 2026 NOMAD DIGIWORK. ALL RIGHTS RESERVED.</p>
            <p>BOOT_SYS: OK</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
