"use client";
import Image from 'next/image';
import Anxiety from '../assets/photo-1758607234692-51ac051a2a4d.jpg';
import Trauma from '../assets/photo-1758274539654-23fa349cc090.jpg';
import Burnout from '../assets/photo-1585693907431-69d82bdced6f.jpg';

import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};


export function Specialties() {
  const specialties = [
    {
      title: 'Anxiety & Panic',
      description:
        "Living with constant worry, racing thoughts, or physical tension can be exhausting. I help clients understand their anxiety patterns and develop practical tools for managing stress, regulating their nervous system, and finding relief.",
      image: Anxiety
    },
    {
      title: ' Trauma & PTSD',
      description:
        "Whether you've experienced a single traumatic event or ongoing patterns of stress and hurt, trauma-focused therapy can help you process what happened and rebuild your sense of safety. I use EMDR and body-based approaches to support healing.",
      image: Trauma
    },
    {
      title: 'Burnout & Perfectionism',
      description:
        "High achievers often push through stress until they hit a wall. If you're feeling disconnected, depleted, or trapped by impossible standards, we'll work together to create healthier patterns and reconnect with what truly matters to you.",
      image: Burnout
    }
  ];

  return (
    <section className="bg-[#e0ffff] py-20 px-8" id="services">
      <motion.div
        className="max-w-350 mx-auto"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-center mb-4 leading-tight text-6xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]"
        >
          How I Can Help
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-center text-[#be570e] mb-16 max-w-2xl mx-auto"
        >
          Specializing in evidence-based therapy for adults in Santa Monica and throughout California
        </motion.p>

        <motion.div
          variants={container}
          className="grid md:grid-cols-3 gap-10"
        >
          {specialties.map((specialty, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className="bg-[#c7f5f5] border-[#d5e4e5] p-8 flex flex-col hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-6">
                <Image
                  src={specialty.image}
                  alt={specialty.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              <h3 className="mb-4 text-center">{specialty.title}</h3>

              <p className="text-base leading-relaxed text-center">
                {specialty.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
