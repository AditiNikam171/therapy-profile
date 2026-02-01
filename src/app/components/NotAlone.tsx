"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import stoneImage from "../assets/stones.jpg";

export function NotAlone() {
  const challenges = [
    'Constant worry or feeling on edge',
    'Difficulty sleeping or racing thoughts at night',
    'Physical tension, headaches, or feeling "wired"',
    'Emotional numbness or disconnection from yourself',
    'Struggling with perfectionism or burnout',
    'Difficulty trusting others or feeling safe in relationships'
  ];

  return (
    // Changed h-200 to h-auto md:h-200 so mobile can grow as needed
    <section className="grid grid-cols-1 md:grid-cols-2 h-auto md:h-200 overflow-hidden">

      {/* IMAGE */}
      <motion.div
        // Added h-64 for mobile height, md:h-full for desktop
        className="bg-[#B5C7C7] h-64 md:h-full relative"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image 
          src={stoneImage} 
          alt="Peaceful zen stones by the ocean" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* CONTENT */}
      <motion.div
        // Changed padding for mobile (px-6 py-12) vs desktop (px-12 py-20)
        className="bg-[#e4f9f9] flex items-top justify-center px-6 py-12 md:px-12 md:py-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-md w-full">

          <motion.h2
            // Responsive font size
            className="mb-2 text-3xl md:text-4xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            You may be experiencing...
          </motion.h2>

          <motion.p
            className="mb-6 text-[#be570e] italic text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Signs that therapy might help
          </motion.p>

          <ul className="mb-8 space-y-3">
            {challenges.map((challenge, index) => (
              <motion.li
                key={index}
                className="flex items-start text-sm md:text-base"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 + index * 0.08 }}
              >
                <span className="mr-3 text-[#be570e] mt-1">•</span>
                <span>{challenge}</span>
              </motion.li>
            ))}
          </ul>

          <motion.p
            className="mb-8 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
          >
            These experiences are more common than you might think—especially among high-achieving adults navigating demanding careers and personal lives. Therapy can help you understand what's happening and develop tools to feel more grounded.
          </motion.p>

          <motion.button
            // Adjusted padding and font size for mobile
            className="w-full md:w-auto border-2 border-[#be570e] text-[#be570e] px-6 py-3 md:px-8 md:py-3 text-sm md:text-base hover:bg-[#be570e] hover:text-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            LEARN MORE ABOUT MY APPROACH →
          </motion.button>

        </div>
      </motion.div>
    </section>
  );
}