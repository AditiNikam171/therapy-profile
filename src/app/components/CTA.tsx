"use client";

import { motion } from "framer-motion";

export function CTA() {
  return (
    <motion.section
      id="contact"
      className="bg-[#682552] py-24 px-8 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="mb-6 leading-tight text-6xl font-['Cormorant_Garamond'] font-semibold text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Ready to take the first step?
        </motion.h2>

        <motion.p
          className="text-white/90 mb-4 text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          If you're looking for a therapist who combines practical tools with
          depth-oriented work—and who understands the realities of living in a
          fast-paced environment—I may be a good fit.
        </motion.p>

        <motion.p
          className="text-white/90 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          Reach out today to schedule a consultation and learn more about how
          therapy can support you.
        </motion.p>

        <motion.button
  className="border-2 border-white text-white px-8 py-3 hover:bg-white hover:text-[#682552] transition-colors mb-6"
  initial={{ opacity: 0, scale: 0.95 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ delay: 0.6, duration: 0.5 }}
>
  BOOK A CONSULTATION
</motion.button>


        <motion.p
          className="text-white/80 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.75 }}
        >
          Serving adults throughout California via telehealth and in-person in
          Santa Monica
        </motion.p>
      </div>
    </motion.section>
  );
}
