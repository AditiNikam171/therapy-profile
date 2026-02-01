"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      className="bg-[#e4f9f9] border-t border-[#E5DED5]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-350 mx-auto pt-20 px-8">
        {/* TOP GRID */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="mb-6 text-4xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
              Dr. Maya Reynolds, PsyD
            </h3>
            <p className="text-[#2e2d2d] mb-1 text-sm">
              Licensed Clinical Psychologist
            </p>
            <p className="text-[#2e2d2d] mb-1 text-sm">45 W 123th Street</p>
            <p className="text-[#2e2d2d] mb-6 text-sm">
              Santa Monica, CA 90401
            </p>
            
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="mb-6 text-4xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
              Office Hours
            </h3>
            <p className="text-[#2e2d2d] mb-1 text-sm">
              Monday – Thursday
            </p>
            <p className="text-[#2e2d2d] mb-3 text-sm">
              9:00 AM – 6:00 PM
            </p>
            <p className="text-[#2e2d2d] mb-1 text-sm">Friday</p>
            <p className="text-[#2e2d2d] text-sm">9:00 AM – 3:00 PM</p>
            <p className="text-[#be570e] text-sm mt-4 italic">
              Evening appointments available
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="mb-6 text-4xl font-['Cormorant_Garamond'] font-semibold text-[#3A3A3A]">
              Services
            </h3>
            {[
              "Anxiety & Panic Therapy",
              "Trauma & PTSD Treatment",
              "Burnout & Stress Management",
            ].map((item, i) => (
              <p key={i} className="mb-2 text-sm">
                <a
                  href="#services"
                  className="text-[#2e2d2d] hover:text-[#be570e] transition-colors"
                >
                  {item}
                </a>
              </p>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM BAR */}
        <motion.div
          className="border-t bg-[#c9eaea] border-[#E5DED5] pt-15 w-370 -ml-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#2e2d2d] mb-4">
            {[
              "Privacy Policy",
              "Terms & Conditions",
              "Good Faith Estimate",
              "Accessibility",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-[#be570e] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <p className="text-center text-sm text-[#be570e] mb-2">
            Providing compassionate, evidence-based therapy in Santa Monica and
            throughout California
          </p>
          <p className="text-center text-xs pb-15 text-[#2e2d2d]">
            © 2024 Dr. Maya Reynolds, PsyD. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
