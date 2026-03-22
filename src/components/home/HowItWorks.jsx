import React, { useState } from "react";
import { motion } from "motion/react";
import LoopTracker from "./LoopTracker";

const HowItWorks = () => {
  const [isTrackerInView, setIsTrackerInView] = useState(false);

  const trackerData = [
    {
      label: "Patient discharged",
      value: 948,
      color: "#2BB2FE",
      popoverContent: {
        title: "Patient discharged",
        description: "Trigger event captured (EHR, ADT feed, or manual entry)",
      },
    },
    {
      label: "Loop Created Automatically",
      value: 283,
      color: "#6D24EA",
      popoverContent: {
        title: "Loop Created Automatically",
        description: "Care tasks + deadlines generated instantly",
      },
    },
    {
      label: "Accountable Owner Assigned",
      value: 247,
      color: "#FDA883",
      popoverContent: {
        title: "Accountable Owner Assigned",
        description:
          "Nurse, call center agent, or care coordinator clearly responsible.",
      },
    },
    {
      label: "Outreach & Verification",
      value: 312,
      color: "#2BE0A1",
      popoverContent: {
        title: "Outreach & Verification",
        description:
          "Call/text/system task executed + patient response verified. If no response, escalation path activated.",
      },
    },
    {
      label: "AI Escalations",
      value: 198,
      color: "#F84572",
      popoverContent: {
        title: "AI Escalations",
        description: "Smart nudges, supervisor alerts, deadline timers",
      },
    },
    {
      label: "Closed & Logged",
      value: 179,
      color: "#3EF1F8",
      popoverContent: {
        title: "Loop Closed & Logged → Proof for reimbursement",
        description:
          "Every step time-stamped + auditable. Reports exportable for compliance, payors, or value-based contracts.",
      },
    },
  ];

  return (
    <motion.div
      className="bg-primary relative z-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="w-full h-8 bg-white rounded-b-full"></div>
      <div className="py-26 px-6 lg:px-20">
        <motion.div
          className=" mx-auto p-10 rounded-3xl bg-[#171717E5] border border-[#372AAC66]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row gap-14">
            <motion.div
              className="w-100%"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="-ml-2">
                <img
                  src="/images/how-it-works.svg"
                  alt="How It Works"
                  className="h-16"
                />
              </div>

              <h2 className="text-white text-4xl md:text-6xl font-bold mb-5">
                How LoopIQ
                <span className="text-brand-hyperlink"> Works</span>
              </h2>
              <p className="text-brand-tertiary text-lg mb-8 w-full lg:w-3/6">
                From discharge to follow-up, every care loop is tracked, owned
                and closed. It’s a continuous process that ensures no patient is
                left behind.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="w-100%"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            viewport={{ once: true }}
            onViewportEnter={() => setIsTrackerInView(true)}
          >
            <LoopTracker
              data={trackerData}
              showValue={false}
              isInView={isTrackerInView}
            />
          </motion.div>
        </motion.div>
      </div>
      <div className="h-14 bg-white rounded-t-4xl z-1"></div>
    </motion.div>
  );
};

export default HowItWorks;
