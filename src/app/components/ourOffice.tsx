"use client";

import Image from "next/image";
import officeImage1 from "../assets//office1.jpeg";
import officeImage2 from "../assets/office2.jpeg";
import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

export function OurOffice() {
  const officeImages = [
    {
      src: officeImage1,
      alt: "Dr. Maya Reynolds therapy office waiting area with natural light in Santa Monica",
    },
    {
      src: officeImage2,
      alt: "Comfortable therapy session room in Santa Monica office",
    },
  ];

  return (
    <motion.section
      className="bg-[#e4f9f9] py-20 px-8"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <div className="max-w-350 mx-auto">
        {/* Section Header */}
        <motion.div className="text-center mb-16" variants={container}>
          <motion.h2
            className="mb-4 text-5xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]"
            variants={fadeUp}
          >
            A Calm Space for Healing
          </motion.h2>

          <motion.p
            className="text-[#6B8E8E] text-lg max-w-3xl mx-auto mb-6"
            variants={fadeUp}
          >
            Located in the heart of Santa Monica, my office is designed to feel like a refuge from the outside world
          </motion.p>

          <motion.p
            className="text-[#4A4A4A] max-w-2xl mx-auto"
            variants={fadeUp}
          >
            Many clients share that the space itself helps them feel more at ease the moment they arrive. Natural light fills the rooms, and the uncluttered, comfortable environment creates a sense of safety and calm—essential foundations for meaningful therapeutic work.
          </motion.p>
        </motion.div>

        {/* Image Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-12"
          variants={container}
        >
          {officeImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
              variants={fadeUp}
            >
              <Image
                src={image.src}
                alt={image.alt}
                className="w-full h-96 object-cover"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Office Details */}
        <motion.div
          className="bg-[#c9eaea] rounded-lg p-12"
          variants={fadeUp}
        >
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div variants={fadeUp}>
              <h3 className="mb-6 text-2xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
                What to Expect
              </h3>
              <div className="space-y-4">
                {[
                  "Private & Confidential: Quiet, soundproof rooms ensure complete privacy for our sessions",
                  "Comfortable Setting: Soft seating, warm lighting, and a calming color palette designed for ease",
                  "Natural Light: Large windows bring in the California sunshine while maintaining complete privacy",
                  "Grounding Environment: Minimalist design helps reduce overwhelm and promote presence",
                ].map((text, i) => (
                  <motion.p
                    key={i}
                    className="text-[#4A4A4A]"
                    variants={fadeUp}
                  >
                    {text}
                  </motion.p>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="mb-6 text-2xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
                Location & Access
              </h3>
              <div className="space-y-6">
                <p className="text-[#4A4A4A]">
                  45 W 123th Street<br />Santa Monica, CA 90401
                </p>
                <p className="text-[#4A4A4A]">
                  Centrally located with easy access throughout Los Angeles County.
                </p>
                <p className="text-[#4A4A4A]">
                  In-person and secure telehealth sessions available.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            className="mt-12 pt-8 border-t border-[#E5DED5] text-center"
            variants={fadeIn}
          >
            <p className="text-[#4A4A4A] mb-6">
              Whether you prefer in-person or virtual sessions, I'm here to provide a safe, supportive space for your healing journey.
            </p>
            <button className="border-2 border-[#be570e] text-[#be570e] px-8 py-3 hover:bg-[#be570e] hover:text-white transition-colors">
              SCHEDULE YOUR FIRST VISIT
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
