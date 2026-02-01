"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Header() {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShow(false);
      } else {
        setShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{
        y: show || isMobileOpen ? 0 : -120,
        opacity: show || isMobileOpen ? 1 : 0,
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="
        sticky top-0 z-50
        bg-[#e4f9f9]
        shadow-[0_4px_20px_rgba(0,0,0,0.06)]
        backdrop-blur-md
      "
    >
      {/* ✅ FIXED WIDTH HANDLING */}
      <div className="w-full px-4 md:px-6">
        <div className="mx-auto max-w-5xl flex items-center justify-between py-3 md:py-4">
          {/* Branding */}
          <div>
            <h1 className="text-xl md:text-3xl tracking-wide font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
              Dr. Maya Reynolds
            </h1>
            <p className="text-xs md:text-sm text-[#be570e] font-['Source_Sans_Pro']">
              Clinical Psychologist, PsyD
            </p>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-2xl">
            {["Services", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#2e2d2d] hover:text-[#be570e] transition-colors font-['Source_Sans_Pro']"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden text-2xl text-[#3A3A3A]"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-[#be570e]/20 bg-[#e4f9f9]"
          >
            <nav className="flex flex-col px-6 py-4 space-y-4">
              {["Services", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-xl text-[#2e2d2d] font-['Source_Sans_Pro'] hover:text-[#be570e] transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
