"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      className="relative w-full py-32 overflow-hidden bg-black z-30 text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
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

        {/* Image Component without useScroll Parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
          className="relative w-full h-[350px] md:h-[450px] lg:h-[500px]"
        >
          <img
            src="/media/about.jpg"
            alt="Luxury restaurant interior"
            className="w-full h-full object-cover object-center rounded-3xl shadow-2xl hover:scale-105 transition duration-700"
          />
        </motion.div>

      </div>
    </section>
  );
}