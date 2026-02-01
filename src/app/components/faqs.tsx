"use client";

import { useState } from "react";
import Image from "next/image";
import faqImage from "../assets/Therapy session-1612365198-hero.jpg";
import { motion, AnimatePresence } from "framer-motion";

export function Faqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Do you offer in-person or telehealth sessions?",
      answer:
        "I offer both in-person therapy from my Santa Monica office and secure telehealth sessions for clients located anywhere in California. My office is a quiet, comfortable space with natural light, designed to help you feel at ease.",
    },
    {
      question: "What types of therapy do you specialize in?",
      answer:
        "I specialize in evidence-based approaches including Cognitive-Behavioral Therapy (CBT), EMDR for trauma processing, mindfulness-based practices, and body-oriented techniques. My focus areas include anxiety, panic, trauma, PTSD, burnout, and perfectionism.",
    },
    {
      question: "Who are your typical clients?",
      answer:
        "Most of my clients are high-achieving adults—professionals, entrepreneurs, and creatives—who feel functional on the outside but are struggling internally with stress, overthinking, or past experiences.",
    },
    {
      question: "How do I know if you're the right therapist for me?",
      answer:
        "The best way to find out is through a consultation call. We can discuss what you're experiencing and whether my approach feels like a good fit. Therapy works best when there’s trust and collaboration.",
    },
  ];

  return (
    <section className="grid md:grid-cols-2 min-h-125 overflow-hidden">
      {/* IMAGE */}
      <motion.div
        className="bg-[#f0f4f4]"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image
          src={faqImage}
          alt="Calm therapy session environment"
          className="w-full h-full object-fill"
          priority
        />
      </motion.div>

      {/* FAQ CONTENT */}
      <motion.div
        className="bg-[#e0f6f6] flex items-center justify-center px-12 py-20"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="w-full max-w-lg">
          <motion.h2
            className="mb-6 leading-tight text-6xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-1">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="border-t border-[#E5DED5] py-6"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="text-lg pr-4 font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
                    {faq.question}
                  </span>
                  <span className="text-2xl shrink-0 font-light text-[#be570e]">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden mt-4"
                    >
                      <p className="text-[#2e2d2d]">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
