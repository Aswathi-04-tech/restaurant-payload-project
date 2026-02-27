"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function GallerySection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const row1 = [
    "/media/pexels-renestrgar-18431672.jpg",
    "/media/pexels-change-c-c-974768353-20943931.jpg",
    "/media/pexels-jonas-mohamadi-3049426.jpg",
    "/media/pexels-saveurssecretes-9148224.jpg",
  ];

  const row2 = [
    "/media/shutterstock_1291051588-min-1.jpg",
    "/media/pexels-chokniti-khongchum-1197604-2280545.jpg",
    "/media/pexels-cristian-rojas-7613568.jpg",
    "/media/c.jpg",
  ];

  return (
    <section ref={containerRef} className="py-32 bg-black overflow-hidden relative z-30">
      <div className="text-center mb-20 px-6">
        <motion.h2 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="text-5xl md:text-7xl font-bold mb-6"
        >
          Visual <span className="text-red-500">Delights</span>
        </motion.h2>
        <p className="text-gray-400 text-lg">A glimpse into our culinary artistry.</p>
      </div>

      <div className="flex flex-col gap-8">
        <motion.div style={{ x: x1 }} className="flex gap-8 whitespace-nowrap">
          {[...row1, ...row1].map((img, i) => (
            <div key={i} className="w-[300px] md:w-[450px] h-[300px] flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl">
              <img src={img} className="w-full h-full object-cover hover:scale-110 transition duration-700" alt="Dish" />
            </div>
          ))}
        </motion.div>

        <motion.div style={{ x: x2 }} className="flex gap-8 whitespace-nowrap ml-[-400px]">
          {[...row2, ...row2].map((img, i) => (
            <div key={i} className="w-[300px] md:w-[450px] h-[300px] flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl">
              <img src={img} className="w-full h-full object-cover hover:scale-110 transition duration-700" alt="Dish" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
