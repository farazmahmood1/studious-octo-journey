import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useMemo, useState } from "react";

const faqs = [
  {
    question: "What is LoopIQ?",
    answer:
      "A loop is a patient’s journey after discharge — from leaving the hospital to closing the follow-up. LoopIQ makes sure no step is missed and ties every action to compliance + revenue.",
  },
  {
    question: "How are SLA timers set?",
    answer:
      "Each specialty (cardiology, ortho, dialysis, PCP) has evidence-based compliance windows (e.g., 24–48 hrs). LoopIQ auto-assigns timers per specialty and shows you time left so you know exactly when action is required.",
  },
  {
    question: "Where does the revenue number come from?",
    answer:
      "LoopIQ ties every closed loop to a CPT billing code. As soon as a patient completes their follow-up, the system logs the compliance + revenue secured automatically.",
  },
  {
    question: "What does “Compliance Secured” mean?",
    answer:
      "It means the patient loop was closed within the SLA window — proof that care was delivered on time, and the hospital won’t lose reimbursement or risk penalties.",
  },
  {
    question: "What happens if a patient doesn’t respond?",
    answer:
      "LoopIQ flags the patient as at-risk, resets the SLA timer, and pushes them to Follow-Up or Escalation so they never get lost.",
  },
  {
    question: "How do agents, admins, and clinicians work together?",
    answer:
      "• Agents handle outreach calls or messages.\n• Admins see compliance + revenue across the team.\n• Clinicians (coming soon) can update medical notes and confirm treatment.\n• Everyone works off the same loop so nothing falls through the cracks.",
  },
  {
    question: "Is this HIPAA compliant?",
    answer: `Yes. Every action is encrypted, logged, and stored securely. AutoProof™ means every compliance step is documented for audits automatically.`,
  },
  {
    question: "How do I know LoopIQ is working?",
    answer: `Your Command Center updates daily:
• Loops Closed ✅
• Patients Saved 🚑
• Revenue Secured 💰
• Compliance % 📊

It’s not abstract — you see the exact patients helped and dollars protected.`,
  },
  {
    question: "Why do some patients show higher risk %?",
    answer: `LoopIQ AI looks at discharge type, diagnosis, and past behavior to predict who’s most likely to miss follow-ups. That way you act before the problem.`,
  },
];
const FAQs = () => {
  const [sortOption, setSortOption] = useState("relevant");

  const sortedFaqs = useMemo(() => {
    if (sortOption === "alphabetical") {
      return [...faqs].sort((a, b) => a.question.localeCompare(b.question));
    }
    return faqs;
  }, [sortOption]);

  return (
    <div>
      <h1 className="text-2xl text-brand-text-primary font-bold mb-5">FAQs</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 bg-white rounded-2xl sm:px-6 px-3 py-6">
        <div className="col-span-2 sm:px-4 lg:border-r border-gray-300">
          <div>
            <h1 className="font-medium text-brand-hyperlink py-4 border-b border-gray-300">
              Getting Started
            </h1>
            <h1 className="font-medium text-brand-text-secondary py-4 border-b border-gray-300">
              Creating a Venue
            </h1>
            <h1 className="font-medium text-brand-text-secondary py-4 border-b border-gray-300">
              Workspace
            </h1>
            <h1 className="font-medium text-brand-text-secondary py-4">
              Event
            </h1>

            <div className="relative overflow-hidden bg-brand-hyperlink text-white p-6 sm:p-10 rounded-lg mt-5">
              <div className="absolute bottom-[-18px] right-[-25px] w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-white/30 backdrop-blur-lg border border-white/20 shadow-inner z-0"></div>
              <div className="absolute bottom-[-30px] right-5 sm:right-10 w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/25 backdrop-blur-md border border-white/20 shadow-inner z-0"></div>

              <div className="relative z-10 text-center sm:text-left">
                <h2 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">
                  Didn't find what you were looking for?
                </h2>
                <p className="text-sm mb-4 sm:mb-5">
                  Contact our customer service
                </p>
                <button
                  onClick={() =>
                    (window.location.href = "mailto:Josiah@loopiq.xyz")
                  }
                  className="inline-block cursor-pointer bg-white text-brand-hyperlink font-semibold px-4 py-2 rounded-lg"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-3">
          <div className="flex gap-2 items-center px-4 pt-6">
            <p className="text-sm text-brand-primary">Sort by :</p>
            <Select value={sortOption} onValueChange={setSortOption}>
              <SelectTrigger className="w-[160px] font-medium text-brand-text-primary rounded-md cursor-pointer">
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevant">Most relevant</SelectItem>
                <SelectItem value="alphabetical">Alphabetical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="py-7 md:px-4 grid gap-6">
            <Accordion type="single" collapsible className="space-y-2">
              {sortedFaqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-brand-disabled rounded-lg px-4 !border-b"
                >
                  <AccordionTrigger className="text-left font-semibold lg:text-lg md:text-base text-sm text-brand-text-primary cursor-pointer hover:text-brand-hyperlink hover:underline underline-offset-2 transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-brand-text-secondary whitespace-pre-line pb-4 text-sm">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
