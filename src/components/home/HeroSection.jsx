import { ArrowRight, Play } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const avatars = [
  "/images/avatar-1.jpg",
  "/images/avatar-2.jpg",
  "/images/avatar-3.jpg",
];
const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <div className="flex-1 container mx-auto px-4 md:px-6 py-6 relative z-10 ">
      {/* Hero Section */}
      <section className="py-28">
        <div className="max-w-5xl mx-auto space-y-2 text-center">
          {/* Join Beta Button */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center bg-white rounded-full shadow-md p-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="flex -space-x-3 mr-1 md:mr-4">
                {/* User avatars - replace with actual images if available */}
                {avatars.map((src, index) => (
                  <motion.div
                    key={index}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                  >
                    <img
                      src={src}
                      alt={`Avatar ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
                <motion.div
                  className="w-10 h-10 rounded-full text-center bg-brand-hyperlink border-2 text-white border-white flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-md text-center font-medium">+</span>
                </motion.div>
              </div>

              <span className="font-medium mr-4">Join 2k+ Testers</span>
              <Button
                variant="headerPrimary"
                size="lg"
                className="rounded-full h-9"
                onClick={() => navigate("/dashboard")}
              >
                Join Beta
                <ArrowRight />
              </Button>
            </motion.div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-7xl font-extrabold text-neutral-800 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Close Every Loop
            <span className="hidden md:inline-block w-3 h-3 bg-brand-hyperlink rounded-full"></span>
            <br className="hidden md:block" /> Capture Every Dollar
            <span className="hidden md:inline-block w-3 h-3 bg-brand-hyperlink rounded-full"></span>{" "}
          </motion.h1>
          <motion.div
            className="max-w-4xl mx-auto text-md md:text-lg text-brand-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <p>
              LoopIQ turns discharge plans into finished actions—timers,
              escalations, and proof-of-work that <br /> cut preventable
              readmissions and unlock reimbursement.
            </p>
          </motion.div>

          {/* Request Demo Button */}
          <motion.div
            className="flex justify-center mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Button
                size="lg"
                onClick={() => navigate("/auth/login")}
                className="border border-white bg-neutral-900 text-white hover:bg-neutral-900/60 rounded-md w-44 py-6 font-semibold text-base flex items-center"
              >
                <ArrowRight className="h-5 w-5" />
                Request a demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
