import { CometCard } from "@/components/ui/comet-card";
import { motion } from "motion/react";

const ServicesSection = () => {
  const services = [
    {
      number: "01",
      title: "Tracker Loops",
      description:
        "Every risk becomes a loop with owners, deadlines & escalation",
      image: "/images/doc-health.png",
    },
    {
      number: "02",
      title: "AI-Driven Follow-Through",
      description:
        'Smart nudges, outreach, "no-fail" escalations and much more',
      image: "/images/services-data.svg",
    },
    {
      number: "03",
      title: "Audit & Payment Ready",
      description: "Immutable action logs for secure reimbursement processes",
      image: "/images/services-qa.svg",
    },
  ];

  return (
    <motion.div
      className="bg-white pb-24 pt-10 relative z-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6">
        {/* Trusted Company Badge */}
        <motion.div
          className="flex justify-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img
            src="/images/why-it-works.svg"
            alt="How It Works"
            className="h-16"
          />
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-5 text-black"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Closing the Loop in Action{" "}
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-brand-secondary text-center max-w-3xl mx-auto mb-16 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          From discharge to compliance, the LoopIQ engine guarantees every loop
          get <br />
          tracked, escalated and closed.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-2 lg:px-20 items-stretch">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + index * 0.2 }}
              viewport={{ once: true }}
            >
              <CometCard>
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 h-full flex flex-col">
                  {/* Card Header with Number */}
                  <div className="flex gap-4 items-center p-5 border-b">
                    <span className="bg-[#F5F5F5] font-mono text-md border border-[#E5E5E5] text-brand-secondary px-2.5 py-2 rounded-xl font-semibold">
                      {service.number}
                    </span>
                    <h3 className="text-xl font-bold mt-1">{service.title}</h3>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <p className="text-gray-600 text-sm">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Image Area */}
                  <div
                    className={`bg-blue-50 py-4 flex items-center justify-center`}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-72 w-auto"
                    />
                  </div>
                </div>
              </CometCard>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesSection;
