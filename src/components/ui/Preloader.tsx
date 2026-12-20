"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY } from "@/data/company";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem("alyasin-preloader-seen");
    if (seen) return;

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem("alyasin-preloader-seen", "1");
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#f7f5f0] text-[#0a192f]"
        >
          <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-40" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#e5a93c] to-[#d96b27] text-[#0a192f] font-display text-xl font-extrabold tracking-tighter shadow-[0_10px_40px_rgba(229,169,60,0.4)]">
              AC
            </div>
            <div className="text-center">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-[0.28em] text-[#0a192f]">
                {COMPANY.brandName}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[#c98a1e]">
                Construction Ltd • Manchester
              </p>
            </div>
            <div className="mt-2 h-[2px] w-48 overflow-hidden rounded-full bg-[#0a192f]/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#e5a93c] to-[#d96b27]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
