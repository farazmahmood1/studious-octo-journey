import React from "react";
import { motion } from "motion/react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Linda A.",
      content:
        "After my knee surgery, the convenience of online consultations made my recovery smoother than I could have imagined.",
      avatar: "/images/testimonial-1.jpg",
    },
    {
      id: 2,
      name: "Henry B.",
      content:
        "Managing chronic conditions like diabetes requires a lot of vigilance, but the medicine refill system has simplified my life.",
      avatar: "/images/testimonial-4.jpg",
    },
    {
      id: 3,
      name: "Joshua T.",
      content:
        "The prescription refill system is a game-changer for managing my diabetes. It's really efficient and completely hassle-free.",
      avatar: "/images/testimonial-3.jpg",
    },
    {
      id: 4,
      name: "Samantha K.",
      content:
        "Finding a doctor who really understands all of my health needs has never been easier. This platform has changed my life.",
      avatar: "/images/testimonial-3.jpg",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Successful Consultations" },
    { number: "2,500+", label: "Healthcare Professionals" },
    { number: "98%", label: "Patient Satisfaction Rate" },
    { number: "200+", label: "Top Specialists" },
  ];
  // bg-gray-900
  return (
    <>
      <motion.div
        className="relative py-24 bg-primary overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left Decorative Dots */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-72 lg:top-46 left-1"
            initial={{ opacity: 0, rotate: -10, y: 20 }} // start hidden + slightly shifted
            whileInView={{ opacity: 1, rotate: 0, y: 0 }} // fade + rotate + slide up
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="/images/testimonials-decoration.svg"
              alt="Decoration"
              className="w-32 md:w-44"
            />
          </motion.div>
        </div>

        {/* Right Decorative Dots */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute bottom-0 right-8"
            initial={{ opacity: 0, rotate: -10, y: 20 }}
            whileInView={{ opacity: 1, rotate: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="/images/testimonials-decoration.svg"
              alt="Decoration"
              className="w-32 md:w-44"
            />
          </motion.div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.h3
              className="text-3xl md:text-4xl font-semibold mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              style={{
                background:
                  "linear-gradient(104.3deg, #0179B4 7.76%, #88D8FF 90.48%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              <span
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  letterSpacing: "0.01em",
                  fontFamily: "'Manrope', sans-serif",
                }}
              >
                What our Client say about us
              </span>
            </motion.h3>
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-white mb-4 tracking-wide font-manrope"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              style={{
                letterSpacing: "0.03em",
                fontFamily: "'Manrope', sans-serif",
              }}
            >
              Hear from Those We've Cared For
            </motion.h2>
            <motion.p
              className="text-neutral-300 max-w-2xl mx-auto pt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Discover the difference we make through the voices of those we've
              served:
            </motion.p>
          </motion.div>

          {/* First Row of Testimonials */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="bg-white rounded-3xl p-8 shadow-lg border-2 border-brand-hyperlink-light"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 overflow-hidden">
                    {testimonial.avatar ? (
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      testimonial.name.split(" ")[0][0]
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-neutral-600 text-base leading-relaxed mb-1">
                      "{testimonial.content}"
                    </p>
                    <p className="font-semibold text-brand-secondary">
                      - {testimonial.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Statistics Section */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-10 max-w-4xl mx-auto mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <div
                  className="text-4xl lg:text-5xl font-bold mb-2"
                  style={{
                    background:
                      "linear-gradient(104.3deg, #0179B4 7.76%, #88D8FF 90.48%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.number}
                </div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Second Row of Testimonials */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            viewport={{ once: true }}
          >
            {testimonials.slice(2, 4).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="bg-white rounded-3xl p-8 shadow-lg border-2 border-brand-hyperlink-light"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.8 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 overflow-hidden">
                    {testimonial.avatar ? (
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      testimonial.name.split(" ")[0][0]
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-neutral-600 text-base leading-relaxed mb-1">
                      "{testimonial.content}"
                    </p>
                    <p className="font-semibold text-brand-secondary">
                      - {testimonial.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default TestimonialsSection;
