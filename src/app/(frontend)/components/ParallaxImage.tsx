"use client";

import { motion } from "framer-motion";

export default function ParallaxImage({ src }: { src: string }) {
  return (
    <div className="relative h-[600px] overflow-hidden bg-black flex items-center justify-center">
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed' // This gives a perfect parallax effect without JS calculations
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white">
            ELEGANCE IN <span className="text-red-500">EVERY BITE</span>
          </h2>
        </motion.div>
      </div>
    </div>
  );
}