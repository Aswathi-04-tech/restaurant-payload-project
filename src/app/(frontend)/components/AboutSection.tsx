"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax vertical movement
  const y = useTransform(scrollYProgress, [0, 1], [120, -120]);

  // Image zoom on scroll
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);

  // Fade effect while scrolling
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      className="relative w-full py-32 overflow-hidden bg-black z-30 text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">

        {/* Text */}
        <motion.div
          style={{ opacity }}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            About Our{" "}
            <span className="text-red-500">
              Restaurant
            </span>
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed">
            Premium dining experience with world class chefs.
            Quality ingredients. Luxury environment.
          </p>

          <button className="mt-10 px-10 py-4 bg-red-500 rounded-full hover:bg-red-600 transition">
            Learn More
          </button>
        </motion.div>

        {/* Parallax Image */}
        <motion.div
          style={{ y, scale }}
          className="relative w-full h-[350px] md:h-[450px] lg:h-[500px]"
        >
          <img
            src="/media/about.jpg"
            alt="Luxury restaurant interior"
            className="w-full h-full object-cover object-center rounded-3xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}