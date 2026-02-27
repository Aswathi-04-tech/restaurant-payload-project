"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ParallaxImage({ src }: { src: string }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <div ref={ref} className="relative h-[600px] overflow-hidden bg-black">
      <motion.img
        src={src}
        style={{ y, scale }}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center px-6"
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white">
            ELEGANCE IN <span className="text-red-500">EVERY BITE</span>
          </h2>
        </motion.div>
      </div>
    </div>
  );
}