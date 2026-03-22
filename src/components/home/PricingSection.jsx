import React from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";

const PricingSection = () => {
  const pricingPlans = [
    {
      name: "Launch (Pilot)",
      price: "$2500",
      period: "/90-day pilot",
      subtitle: "(then convert or cancel)",
      features: [
        "Loop Tracker™ core loop closure workflow",
        "BillProof Lite™ compliance log + limited CPT export",
        "Everything in Proof",
        "BillProof Standard™ full CPT mapping + compliance exports",
        "AutoProof™ automated audit-ready reporting + medical data",
        "ROI Dashboard, real-time revenue + compliance metrics",
        "Everything in Core",
        "BillProof Enterprise™ live compliance dashboards + revenue optimization",
        "AI Escalations, predictive 'at-risk loop' alerts",
        "Investor Mode™, instant ROI demo for boards & leadership",
      ],
    },
    {
      name: "Core (Base)",
      price: "$1,500",
      period: "USD/year",
      subtitle: "+ $50/bed OR $5/patient",
      features: [
        "Loop Tracker™ core loop closure workflow",
        "BillProof Lite™ compliance log + limited CPT export",
        "Everything in Proof",
        "BillProof Standard™ full CPT mapping + compliance exports",
        "AutoProof™ automated audit-ready reporting + medical data",
        "ROI Dashboard, real-time revenue + compliance metrics",
        "Everything in Core",
        "BillProof Enterprise™ live compliance dashboards + revenue optimization",
        "AI Escalations, predictive 'at-risk loop' alerts",
        "Investor Mode™, instant ROI demo for boards & leadership",
      ],
    },
    {
      name: "Command (Premium)",
      price: "Custom",
      period: "",
      subtitle: "Custom pricing (enterprise, multi-site, or health systems)",
      features: [
        "Loop Tracker™ core loop closure workflow",
        "BillProof Lite™ compliance log + limited CPT export",
        "Everything in Proof",
        "BillProof Standard™ full CPT mapping + compliance exports",
        "AutoProof™ automated audit-ready reporting + medical data",
        "ROI Dashboard, real-time revenue + compliance metrics",
        "Everything in Core",
        "BillProof Enterprise™ live compliance dashboards + revenue optimization",
        "AI Escalations, predictive 'at-risk loop' alerts",
        "Investor Mode™, instant ROI demo for boards & leadership",
      ],
    },
  ];

  return (
    <motion.div
      className="relative py-28 bg-black"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Simple & Affordable Pricing
          </motion.h2>

          <motion.p
            className="text-neutral-400/90 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            Everyone deserves access to personal health insights.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#171717F2] rounded-2xl p-8 border border-gray-800">
            {/* Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
              <div className="lg:col-span-1"></div>{" "}
              {/* Empty space for feature labels */}
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-white font-semibold text-lg mb-4">
                    {plan.name}
                  </h3>

                  <div className="mb-2">
                    {plan.name === "Command (Premium)" ? (
                      <div
                        className="text-4xl font-bold bg-clip-text text-transparent"
                        style={{
                          background:
                            "linear-gradient(90deg, #FFFFFF 0%, #A3B3FF 50%, #E0E7FF 100%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                        }}
                      >
                        {plan.price}
                      </div>
                    ) : (
                      <div
                        className="text-4xl flex items-center gap-1 justify-center font-bold bg-clip-text text-transparent"
                        style={{
                          background:
                            "linear-gradient(90deg, #FFFFFF 0%, #A3B3FF 50%, #E0E7FF 100%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                        }}
                      >
                        <p>{plan.price}</p>
                        {plan.period && (
                          <span className="text-sm ml-1">{plan.period}</span>
                        )}
                      </div>
                    )}
                  </div>

                  <p className="text-[#E0E7FFE5] text-sm">{plan.subtitle}</p>
                </motion.div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="space-y-4">
              {[
                "Loop Tracker™ core loop closure workflow",
                "BillProof Lite™ compliance log + limited CPT export",
                "Everything in Proof",
                "BillProof Standard™ full CPT mapping + compliance exports",
                "AutoProof™ automated audit-ready reporting + medical data",
                "ROI Dashboard, real-time revenue + compliance metrics",
                "Everything in Core",
                "BillProof Enterprise live compliance dashboards + revenue optimization",
                "AI Escalations, predictive 'at-risk loop' alerts",
                "Investor Mode™, instant ROI demo for boards & leadership",
              ].map((feature, featureIndex) => (
                <motion.div
                  key={featureIndex}
                  className="grid grid-cols-1 lg:grid-cols-4 gap-8 py-4 border-b border-gray-800 last:border-b-0"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 1.0 + featureIndex * 0.05,
                  }}
                  viewport={{ once: true }}
                >
                  {/* Feature Name */}
                  <div className="lg:col-span-1">
                    <p className="text-white font-medium">{feature}</p>
                  </div>

                  {/* Check marks for each plan */}
                  {pricingPlans.map((plan, planIndex) => (
                    <div
                      key={planIndex}
                      className="flex justify-center items-center lg:justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{
                          duration: 0.3,
                          delay: 1.2 + featureIndex * 0.05 + planIndex * 0.02,
                        }}
                        viewport={{ once: true }}
                      >
                        <img
                          src="/images/tick-icon.png"
                          alt="Tick"
                          className="w-7"
                        />{" "}
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PricingSection;
