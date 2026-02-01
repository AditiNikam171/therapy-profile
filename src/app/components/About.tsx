"use client";

import Image from "next/image";
import therapistImage from "../assets/Dr. Maya Reynolds.png";
import { motion } from "framer-motion";

export function About() {
  return (
    <section
      id="about"
      className="grid md:grid-cols-2 min-h-screen overflow-hidden"
    >
      {/* TEXT SIDE */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="bg-[#f4c7e5] flex items-center justify-center px-6 py-12 md:px-12 md:py-20"
      >
        <div className="max-w-lg">
          <h2 className="mb-6 leading-tight text-3xl md:text-4xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
            Meet Dr. Maya Reynolds
          </h2>

          <p className="mb-6">
            I'm a licensed clinical psychologist based in Santa Monica,
            California, specializing in therapy for adults navigating anxiety,
            trauma, and burnout.
          </p>

          <p className="mb-6">
            My approach is warm, collaborative, and grounded. I integrate
            evidence-based methods like CBT, EMDR, mindfulness-based practices,
            and body-oriented techniques.
          </p>

          <p className="mb-6">
            Many of my clients are high-achieving professionals, entrepreneurs,
            and creatives who feel "functional" on the outside while quietly
            struggling internally.
          </p>

          <p className="mb-8">
            I offer both in-person sessions from my Santa Monica office and
            secure telehealth throughout California.
          </p>

        </div>
      </motion.div>

      {/* IMAGE SIDE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-[#f6e1ef] flex items-center justify-center px-6 py-12 md:p-12"
      >
        <Image
          src={therapistImage}
          alt="Dr. Maya Reynolds, PsyD - Licensed Clinical Psychologist in Santa Monica"
          className="w-full max-w-sm md:max-w-md h-auto rounded-lg object-cover shadow-xl"
          priority
        />
      </motion.div>
    </section>
  );
}
