import React from "react";
import { motion } from "framer-motion";

const Founder = () => {
  return (
    <section className="relative py-16 md:py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-6 md:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img
                  src="/images/founder.jpeg"
                  alt="Founder"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-blue-50 text-[#372AAC] px-4 py-2 text-xs md:text-sm font-semibold border-2 rounded border-dashed border-[#372AAC]">
                  VISION BEHIND LOOPIQ
                </span>
              </div>

              <h2 className="text-5xl font-bold text-gray-900">
                Our <span className="text-brand-hyperlink">Founders</span>{" "}
                Message
              </h2>

              <div className="space-y-4 text-gray-700 text-base leading-relaxed">
                <p>
                  In healthcare, partial follow-through is failure. Too often,
                  patients leave the hospital with discharge plans that never
                  translate into action calls are missed, follow-ups die, and
                  preventable readmissions cost lives and millions of dollars.
                </p>

                <p>
                  LoopIQ was built to change that. We make the last mile of care
                  non-negotiable by ensuring every loop is tracked, owned,
                  escalated, and closed. Our mission is simple: deliver the care
                  patients are promised - while giving hospitals the
                  accountability, compliance, and financial outcomes they
                  demand.
                </p>

                <p className="font-medium text-gray-900">
                  No more dropped balls. No more preventable harm. With LoopIQ,
                  closing the loop isn't optional - it's the standard.
                </p>
              </div>

              <div className="pt-2">
                <p className="text-lg md:text-xl font-bold text-gray-900">
                  Josiah Nwankwo, Founder & CEO
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Founder;
