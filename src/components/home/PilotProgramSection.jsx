import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PilotProgramSection = () => {
  const benefits = [
    "Recover up to $72K per 100 discharges annually",
    "Reduce readmissions by 15% in 90 days",
    "Deliver 100% audit-ready compliance logs for CMS & payers",
  ];

  const timelineData = [
    {
      phase: "Scoping & Setup",
      weeks: [1, 2],
      color: "bg-cyan-500",
    },
    {
      phase: "Training + Go-Live",
      weeks: [3, 4],
      color: "bg-cyan-500",
    },
    {
      phase: "Data Collection + Iteration",
      weeks: [5, 6, 7, 8],
      color: "bg-cyan-500",
    },
    {
      phase: "Outcome Review",
      weeks: [9, 10, 11, 12],
      color: "bg-cyan-500",
    },
  ];

  const keyPoints = [
    "Flexible models (facility fee / per-bed)",
    "White-glove support (we run alongside your team)",
    "No integration headaches (EHR-agnostic)",
    "Results in 60-90 days expansion-ready",
  ];

  const navigate = useNavigate();

  return (
    <section className="relative py-20 px-4 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Start with a Low-Risk pilot,
            <br />
            End with Measurable ROI
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Hospitals don't need another "test project." LoopIQ pilots are
            structured, time-bound, and designed to prove clinical + financial
            ROI in &lt;90 days.
          </p>
        </motion.div>

        {/* Benefits Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white text-black rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <p className="text-xl font-semibold leading-relaxed">{benefit}</p>
            </div>
          ))}
        </motion.div>

        {/* Pilot Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-center mb-12">
            Pilot <span className="text-blue-400">Timeline</span>
          </h3>

          <div className="rounded-lg shadow-lg overflow-x-auto ">
            <div className="bg-white rounded-lg overflow-hidden min-w-[900px] lg:min-w-[1000px] xl:min-w-0">
              {/* Header Row */}
              <div className="grid grid-cols-[160px_1fr] md:grid-cols-[220px_1fr] ">
                <div className="bg-[#2A2A2A] relative flex items-center px-4 py-3 z-20 border-t-2 border-l-2 border-white rounded-t-md ">
                  <span className="text-white font-semibold text-base md:text-xl absolute top-6 lg:top-6 left-4 ">
                    Pilot Timeline
                  </span>
                </div>
                <div className="grid grid-cols-12">
                  <div className="col-span-4 bg-[#2A2A2A] text-white font-semibold text-xs md:text-sm flex items-center px-4 py-2 md:py-3 border-2 border-white rounded-md">
                    1st Month
                  </div>
                  <div className="col-span-4 bg-[#2A2A2A] text-white font-semibold text-xs md:text-sm flex items-center px-4 py-2 md:py-3 border-2 border-white rounded-md">
                    2nd Month
                  </div>
                  <div className="col-span-4 bg-[#2A2A2A] text-white font-semibold text-xs md:text-sm flex items-center px-4 py-2 md:py-3 border-2 border-white rounded-md">
                    3rd Month
                  </div>
                </div>
              </div>

              {/* Weeks Header */}
              <div className="grid grid-cols-[160px_1fr] md:grid-cols-[220px_1fr]">
                <div className="bg-[#2A2A2A] sticky left-0 z-10 border-l-2 border-white rounded-b-md"></div>
                <div className="grid grid-cols-12">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-[#2A2A2A] text-white text-center text-xs py-1.5 border-2 border-white rounded-md"
                    >
                      Week {i + 1}
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline Rows */}
              {timelineData.map((phase, phaseIndex) => (
                <div
                  key={phaseIndex}
                  className="grid grid-cols-[160px_1fr] md:grid-cols-[220px_1fr]"
                >
                  <div className="bg-[#B9E7FA] text-[#1D1F2C] font-semibold text-xs md:text-sm flex items-center px-3 py-2 border-3 border-white rounded sticky left-0 z-10">
                    {phase.phase}
                  </div>
                  <div className="grid grid-cols-12">
                    {[...Array(12)].map((_, weekIndex) => {
                      const weekNumber = weekIndex + 1;
                      const isActive = phase.weeks.includes(weekNumber);
                      const isStart = phase.weeks[0] === weekNumber;
                      const isEnd =
                        phase.weeks[phase.weeks.length - 1] === weekNumber;

                      return (
                        <div
                          key={weekIndex}
                          className="relative flex items-center justify-center"
                        >
                          {isActive && (
                            <div
                              className={`absolute h-8 bg-[#009FD4] border-none w-full ${
                                isStart ? "rounded-l-xl" : ""
                              } ${isEnd ? "rounded-r-xl" : ""}`}
                            ></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Key Pilot Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-4xl font-bold text-center mb-12">
            Key Pilot <span className="text-cyan-400">Overview</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {keyPoints.map((point, index) => (
              <div
                key={index}
                className="bg-white text-black rounded-2xl p-6 flex items-center gap-4 shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-lg font-semibold">{point}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Quote & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-gray-400 text-lg italic mb-8 max-w-3xl mx-auto">
            "Behind every missed follow-up is a patient at risk. LoopIQ makes
            sure they're never forgotten — while helping your hospital unlock
            hidden revenue."
          </p>

          <button
            onClick={() => navigate("/auth/login")}
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Request a demo & Pilot Overview
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PilotProgramSection;
