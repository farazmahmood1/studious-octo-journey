import React from "react";
import { motion } from "motion/react";
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/ui/marquee";

const TrustedInstitutions = () => {
  // Array of brand logos from 0 to 13
  const brandLogos = Array.from(
    { length: 14 },
    (_, i) => `/images/marquee/brand_${i}.svg`
  );

  return (
    <motion.div
      className="bg-white py-20 relative z-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-10">
        {/* Trusted Company Badge */}
        <motion.div
          className="flex -ml-2"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img
            src="/images/trusted-companies.svg"
            alt="Trusted Companies"
            className="h-15 cursor-pointer"
          />
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Trusted Companies
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-brand-secondary max-w-3xl mb-2 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          Trusted by frontline teams — Closing the loop where it counts.
        </motion.p>
        <motion.p
          className="text-brand-secondary max-w-3xl mb-8 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          In confidential evaluations with leading FQHCs, dialysis centers, and
          specialty clinics across Texas.
        </motion.p>

        {/* Badges row (logos ignored as requested) */}

        {/* Bullets below badges */}
        <motion.ul
          className="flex flex-wrap flex-col lg:flex-row gap-4 justify-start mb-8 text-base font-medium text-brand-secondary"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <li className="lg:after:content-['•'] after:ml-4 after:text-brand-hyperlink last:after:content-none">
            PHI-light pilots (no EHR integration required)
          </li>
          <li className="lg:after:content-['•'] after:ml-4 after:text-brand-hyperlink last:after:content-none">
            Live in ≤30 days
          </li>
          <li>Audit-ready reports</li>
        </motion.ul>

        {/* Horizontal compliance strip */}
        <motion.div
          className="w-full bg-gray-100 py-3 px-4 rounded-lg text-center text-sm font-semibold text-brand-secondary mb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          Security & Compliance: HIPAA-aware • SOC 2 in-progress • Audit trails
          exportable.
        </motion.div>

        {/* First Row of Logos */}
        {/* <motion.div
          className="mb-8 overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <Marquee className="py-4">
            <MarqueeFade side="left" />
            <MarqueeContent pauseOnHover={true} speed={25}>
              {brandLogos.slice(0, 7).map((logo, index) => (
                <MarqueeItem key={index} className="mx-8">
                  <img
                    src={logo}
                    alt={`Healthcare Partner ${index + 1}`}
                    className="h-16 md:h-24 object-contain"
                  />
                </MarqueeItem>
              ))}
            </MarqueeContent>
            <MarqueeFade side="right" />
          </Marquee>
        </motion.div> */}

        {/* Second Row of Logos */}
        {/* <motion.div
          className="mb-8 overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          viewport={{ once: true }}
        >
          <Marquee className="py-4">
            <MarqueeFade side="left" />
            <MarqueeContent pauseOnHover={true} speed={25} direction="right">
              {brandLogos.slice(7, 14).map((logo, index) => (
                <MarqueeItem key={index} className="mx-8">
                  <img
                    src={logo}
                    alt={`Healthcare Partner ${index + 8}`}
                    className="h-16 md:h-24 object-contain"
                  />
                </MarqueeItem>
              ))}
            </MarqueeContent>
            <MarqueeFade side="right" />
          </Marquee>
        </motion.div> */}
      </div>
    </motion.div>
  );
};

export default TrustedInstitutions;
