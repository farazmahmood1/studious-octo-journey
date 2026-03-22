import { useCreateBetaUserMutation } from "@/redux/apis/authApi";
import { CircleCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import toast from "react-hot-toast";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [betaEmail, setBetaEmail] = useState("");

  const [createBetaUser, { isLoading }] = useCreateBetaUserMutation();

  const handleSubmit = async (e, type) => {
    e.preventDefault();
    const targetEmail = type === "beta" ? betaEmail : email;

    if (!targetEmail) return;

    try {
      await createBetaUser({
        email: targetEmail,
        type: "early_access",
      }).unwrap();

      if (type === "beta") setBetaEmail("");
      else setEmail("");
      toast.success(
        `Email sent successfully,
         our team will get back you shortly`
      );
    } catch (error) {
      console.error(`${type} user creation failed:`, error);
    }
  };

  return (
    <footer className="bg-gray-50">
      {/* Beta Access Section */}
      <motion.div
        className="relative px-6 py-16 mx-auto bg-[#EEF2FF] mb-12 rounded-3xl max-w-7xl overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Background Gradient Image */}
        <div className="absolute inset-0">
          <img
            src="/images/beta-gradiant.svg"
            alt="Beta Background"
            className="w-full h-full object-cover translate-x-0 lg:translate-x-44"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Beta Access Badge */}
              <motion.div
                className="inline-flex items-center mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="-ml-2">
                  <img
                    src="/images/beta-access.svg"
                    alt="How It Works"
                    className="h-16"
                  />
                </div>
              </motion.div>

              <motion.h2
                className="text-5xl lg:text-6xl font-bold  mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Join our{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(104.3deg, #0179B4 7.76%,rgb(2, 141, 210) 90.48%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Beta
                </span>
              </motion.h2>

              <motion.p
                className=" text-lg mb-8 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Whether you're a clinic looking to simplify compliance, a
                provider tired of chasing follow-ups, or a system ready to turn
                oversight into revenue, LoopIQ helps you close every loop. Try
                it early and help shape a smarter way to manage risk,
                compliance, and patient engagement.
              </motion.p>

              {/* Feature Points */}
              <motion.div
                className="flex flex-wrap gap-6 "
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2">
                  <CircleCheck fill="#000000" color="#ffffff" size={18} />
                  <span className="text-sm text-brand-ink">
                    Early feature access
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CircleCheck fill="#000000" color="#ffffff" size={18} />
                  <span className="text-sm text-brand-ink">
                    Priority onboarding
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - Form */}
            <motion.div
              className="lg:ml-12 mt-10"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-left mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="text-brand-ink text-lg font-bold">
                  Sign up for early access ↓
                </p>
              </motion.div>

              <form
                onSubmit={(e) => handleSubmit(e, "beta")}
                className="space-y-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <input
                    type="email"
                    placeholder="Email address"
                    value={betaEmail}
                    onChange={(e) => setBetaEmail(e.target.value)}
                    className="w-full px-6 py-4 rounded-lg border-none outline-none bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                    required
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full cursor-pointer bg-gray-900 hover:bg-black text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? "Joining" : "Join Beta"}
                </motion.button>

                <motion.p
                  className="text-brand-ink text-xs text-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  viewport={{ once: true }}
                >
                  We respect your privacy. Unsubscribe at any time.
                </motion.p>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Footer Links Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-gray-900 mb-6">Resources</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Get LoopIQ
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Legal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-gray-900 mb-6">Legal</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Join Now */}
            <motion.div
              className="md:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-gray-900 mb-6">Join Now</h3>
              <p className="text-gray-600 mb-4">
                Experience the future of healthcare with LoopIQ.
                <br /> Limited spots available.
              </p>

              <form
                onSubmit={(e) => handleSubmit(e, "join")}
                className="flex lg:flex-row flex-col gap-3"
              >
                <div className="relative w-full max-w-xs">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pr-36 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <button
                    type="submit"
                    className="absolute cursor-pointer top-1.5 right-2 text-white font-semibold rounded-md px-5 py-2 shadow-md transition-all duration-200 focus:outline-none"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(4, 153, 203, 0.0156863) 0%, #0499CB 100%)",
                    }}
                  >
                    {isLoading ? "Joining" : "Join Now"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Bottom Footer with Social Links and Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 order-2 md:order-1">
              © {new Date().getFullYear()} LoopIQ. All rights reserved.
            </p>
            <motion.div
              className="flex items-center gap-6 order-1 md:order-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <a href="#">
                <img
                  src="/images/social/linkedin.png"
                  alt="LinkedIn"
                  className="w-7 h-7"
                />
              </a>
              <a href="#">
                <img
                  src="/images/social/facebook.png"
                  alt="Facebook"
                  className="w-7 h-7"
                />
              </a>
              <a href="#">
                <img
                  src="/images/social/insta.png"
                  alt="Instagram"
                  className="w-7 h-7"
                />
              </a>
              <a href="#">
                <img src="/images/social/x.png" alt="X" className="w-7 h-7" />
              </a>
              <a href="#">
                <img
                  src="/images/social/tiktok.png"
                  alt="TikTok"
                  className="w-7 h-7"
                />
              </a>
              <a href="#">
                <img
                  src="/images/social/youtube.png"
                  alt="Youtube"
                  className="w-7 h-7"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
