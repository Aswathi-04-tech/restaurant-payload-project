"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Fresh Ingredients",
    description: "We source only the finest organic ingredients from local sustainable farms.",
    image: "/media/1.jpg",
  },
  {
    title: "Master Chefs",
    description: "Our world-class culinary team brings decades of experience to your plate.",
    image: "/media/cheff.jpg",
  },
  {
    title: "Elegant Ambiance",
    description: "A multisensory experience designed with comfort and luxury in mind.",
    image: "/media/am.jpg",
  }
];

export default function FeaturesSection() {
  return (
    <section className="bg-neutral-950 py-32 px-6 relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Why <span className="text-red-500">Dine</span> With Us?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto"
          >
            We don't just serve food; we create memories that last a lifetime.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-[400px] overflow-hidden rounded-3xl mb-8">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition duration-700" />
              </div>
              <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
