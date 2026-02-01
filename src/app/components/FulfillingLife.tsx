"use client";

import Image from "next/image";
import officeImage from "../assets/not alone.jpg";
import { motion } from "framer-motion";

export function FulfillingLife() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 w-full overflow-hidden">
      
      {/* TEXT SIDE */}
      <motion.div
        className="bg-[#c6e4e4] flex flex-col"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex items-center px-6 py-12 md:px-12 md:py-20 grow">
          
          {/* width constraint ONLY here */}
          <div className="w-full max-w-xl">
            <motion.h2 className="mb-6 text-4xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
              You don't have to navigate this alone.
            </motion.h2>

            <motion.p className="mb-6 text-base md:text-lg">
              Many of my clients are high-achieving professionals who appear
              functional on the outside—but internally feel exhausted, stuck
              in cycles of worry, or emotionally on edge.
            </motion.p>

            <motion.p className="text-base md:text-lg">
              If you're quietly struggling with anxiety, tension, sleepless
              nights, or the weight of past experiences, therapy can be a space
              to slow down, reconnect, and find steadier ground.
            </motion.p>
          </div>
        </div>

        {/* CTA BAR */}
        <div className="bg-[#be570e] py-5 md:py-6 text-center">
          <a
            href="#contact"
            className="text-white text-sm md:text-base font-semibold tracking-wide inline-block"
          >
            BEGIN YOUR HEALING JOURNEY →
          </a>
        </div>
      </motion.div>

      {/* IMAGE SIDE */}
      <motion.div
        className="relative h-64 md:h-auto"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <Image
          src={officeImage}
          alt="Calm therapy office in Santa Monica"
          className="w-full h-full object-cover"
          priority
        />
      </motion.div>
    </section>
  );
}
