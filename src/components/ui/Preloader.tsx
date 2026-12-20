"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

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
          <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center gap-5 px-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[#e5a93c]/50 bg-[#081424] p-4 shadow-[0_20px_50px_rgba(10,25,47,0.2)]">
              <Image
                src="/brand/alyasin-logo-full.png"
                alt="ALYASIN CONSTRUCTION LTD"
                width={320}
                height={98}
                priority
                className="h-auto w-64 sm:w-80 object-contain"
              />
            </div>
            <div className="mt-1 h-[2px] w-48 overflow-hidden rounded-full bg-[#0a192f]/10">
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
