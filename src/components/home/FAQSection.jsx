import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const MotionButton = motion(Button);

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqData = [
    {
      category: "Core Product:",
      questions: [
        {
          id: 1,
          question: "What exactly does LoopIQ do?",
          answer:
            "LoopIQ is a comprehensive healthcare communication platform that streamlines patient care coordination, automates follow-ups, and ensures no patient falls through the cracks in your healthcare system.",
        },
        {
          id: 2,
          question: "Do nurses have to track everything manually?",
          answer:
            "No, LoopIQ automates most tracking processes. Our AI-powered system monitors patient interactions, appointments, and care plans automatically, reducing manual work for your nursing staff.",
        },
        {
          id: 3,
          question: "How is this different from my EHR dashboard?",
          answer:
            "While EHRs store patient data, LoopIQ focuses on active care coordination and communication. We integrate with your existing EHR to provide intelligent alerts, automated follow-ups, and proactive patient engagement.",
        },
      ],
    },
    {
      category: "Moats & Differentiators",
      questions: [
        {
          id: 4,
          question: "What is Bill Proof™?",
          answer:
            "Bill Proof™ is our proprietary technology that ensures accurate billing and reduces claim denials by automatically verifying patient information, insurance eligibility, and coding accuracy before submission.",
        },
        {
          id: 5,
          question: "How do patients engage with LoopIQ?",
          answer:
            "Patients interact through secure messaging, automated appointment reminders, care plan updates, and our patient portal. Everything is designed to be simple and accessible across all devices.",
        },
        {
          id: 6,
          question: "Do I need integrations to start?",
          answer:
            "LoopIQ works out of the box with basic functionality. However, EHR integrations unlock the full potential of our platform. We support all major EHR systems and can typically integrate within 2-4 weeks.",
        },
      ],
    },
    {
      category: "ROI & Trust",
      questions: [
        {
          id: 7,
          question: "What results can I expect?",
          answer:
            "Our clients typically see 40% reduction in patient no-shows, 60% improvement in care coordination efficiency, and 25% increase in patient satisfaction scores within the first 90 days.",
        },
        {
          id: 8,
          question: "Who is LoopIQ for?",
          answer:
            "LoopIQ is designed for healthcare organizations of all sizes - from small practices to large health systems. We serve hospitals, clinics, specialty practices, and accountable care organizations.",
        },
        {
          id: 9,
          question: "What makes LoopIQ different?",
          answer:
            "Our AI-powered approach to care coordination, seamless EHR integrations, and focus on closing communication gaps sets us apart. Plus, our Bill Proof™ technology ensures you capture revenue while improving patient care.",
        },
      ],
    },
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const navigate = useNavigate();

  return (
    <motion.div
      className="relative py-8 mb-8 bg-gray-50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* FAQ Badge */}
          <motion.div
            className="inline-flex items-center mb-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="-ml-2">
              <img src="/images/faqs.svg" alt="How It Works" className="h-16" />
            </div>
          </motion.div>

          <motion.h2
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Questions That Close Loops
          </motion.h2>

          <motion.p
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            Not another FAQ. Real answers to why LoopIQ matters.
          </motion.p>
        </motion.div>

        {/* FAQ Categories */}
        <motion.div
          className="space-y-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          {faqData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-4">
              {/* Category Title */}
              <motion.h3
                className="text-xl font-bold text-gray-900 mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.0 + categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                {category.category}
              </motion.h3>

              {/* Questions */}
              <div className="space-y-3">
                {category.questions.map((faq, questionIndex) => (
                  <motion.div
                    key={faq.id}
                    className="border border-gray-200 rounded-lg overflow-hidden bg-white"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 1.2 + categoryIndex * 0.1 + questionIndex * 0.05,
                    }}
                    viewport={{ once: true }}
                  >
                    {/* Question Button */}
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                    >
                      <span className="font-medium text-gray-900 pr-4">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: openFAQ === faq.id ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0"
                      >
                        <Plus className="w-5 h-5 text-gray-600" />
                      </motion.div>
                    </button>

                    {/* Answer */}
                    <AnimatePresence>
                      {openFAQ === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-0">
                            <p className="text-gray-600 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-lg mb-1 font-bold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            viewport={{ once: true }}
          >
            Still have questions?
          </motion.p>
          <motion.p
            className="text-gray-500 text-sm mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.7 }}
            viewport={{ once: true }}
          >
            Let us show you live how it works. Book a demo today{" "}
          </motion.p>
          <MotionButton
            size="xl"
            className="font-semibold px-8"
            variant="headerPrimary"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/auth/login")}
          >
            Close the loop
          </MotionButton>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FAQSection;
