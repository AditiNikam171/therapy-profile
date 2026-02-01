"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const sections = [
    {
      title: "Education & Training",
      content:
        "Doctor of Psychology (PsyD) in Clinical Psychology. Specialized training in trauma-focused therapies including EMDR, cognitive-behavioral therapy (CBT), and somatic approaches. Continued education in mindfulness-based interventions and attachment-focused therapy.",
    },
    {
      title: "Therapeutic Approach",
      content:
        "I take a warm, collaborative, and grounded approach to therapy. Sessions are structured enough to feel supportive while leaving space for reflection and depth. I integrate evidence-based methods to address both the emotional and physiological aspects of anxiety, trauma, and stress.",
    },
    {
      title: "Areas of Focus",
      content:
        "Anxiety and panic disorders, trauma and PTSD, professional burnout, perfectionism, high-functioning stress, relationship challenges, and the impact of early life experiences on current functioning.",
    },
  ];

  return (
    <section className="bg-[#c7f5f5] py-16 sm:py-20">
      {/* FULL WIDTH OUTER */}
      <div className="w-full px-4 sm:px-6">
        {/* CONSTRAINED INNER */}
        <div className="mx-auto max-w-3xl">
          
          {/* Heading */}
          <motion.h2
            className="mb-6 text-4xl sm:text-5xl md:text-6xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A] text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            My Professional Background
          </motion.h2>

          <motion.p
            className="text-center text-[#be570e] mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Evidence-based expertise rooted in compassionate, trauma-informed care
          </motion.p>

          <div className="space-y-1">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                className="border-t border-[#3A3A3A]/20 py-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-lg sm:text-xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
                    {section.title}
                  </span>
                  <span className="text-2xl shrink-0 font-light text-[#be570e]">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      className="mt-4 sm:mt-6 pl-3 sm:pl-6"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      <p className="text-[#2e2d2d] text-sm sm:text-base">
                        {section.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
            <div className="border-b border-[#3A3A3A]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
