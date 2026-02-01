"use client";

import Image from "next/image";
import heroImage from "../assets/Dr. Maya Reynolds.png";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="bg-[#e4f9f9] w-full flex items-center overflow-hidden">
      
      {/* ✅ FULL-WIDTH OUTER WRAPPER */}
      <div className="w-full px-4 sm:px-6">
        
        {/* ✅ WIDTH CONSTRAINT ONLY ON DESKTOP */}
        <div className="mx-auto max-w-5xl py-12 md:py-20">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* IMAGE */}
            <motion.div
              className="flex justify-center md:justify-start"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div
                className="
                  w-full max-w-75 md:max-w-none md:w-140
                  aspect-[0.7] md:aspect-auto
                  rounded-t-full overflow-hidden
                  shadow-lg border-4 md:border-8 border-[#e4f9f9]
                  mx-auto md:mx-0
                "
              >
                <Image
                  src={heroImage}
                  alt="Dr. Maya Reynolds, Clinical Psychologist"
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </motion.div>

            {/* TEXT */}
            <motion.div
              className="text-center md:text-left"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="mb-4 md:mb-6 text-4xl md:text-6xl leading-tight font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
                Therapy for Anxiety, Trauma & Burnout in Santa Monica
              </h1>

              <p className="text-base md:text-lg mb-4 text-[#2e2d2d]">
                Licensed Clinical Psychologist serving adults in California
              </p>

              <p className="text-sm md:text-base mb-8 text-[#be570e] max-w-xl mx-auto md:mx-0">
                Compassionate, evidence-based care for high-achieving adults
                navigating stress, overthinking, and the lasting impact of past
                experiences.
              </p>

              <button className="border-2 border-[#be570e] text-[#be570e] px-6 py-3 md:px-8 md:py-3 transition-all hover:bg-[#be570e] hover:text-white">
                SCHEDULE CONSULTATION
              </button>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
