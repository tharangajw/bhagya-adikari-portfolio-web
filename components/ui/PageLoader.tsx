"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/lib/portfolio-data";

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 650);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950 text-white"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ifs-blue text-sm font-bold text-white">
                BA
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {PROFILE.name}
              </span>
            </div>

            {/* Minimal progress bar */}
            <div className="h-0.5 w-44 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-ifs-blue to-ifs-cyan-light"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
