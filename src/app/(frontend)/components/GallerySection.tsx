"use client";

import { motion } from "framer-motion";

export default function GallerySection() {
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
    <section className="py-24 bg-black overflow-hidden relative z-30">
      <div className="text-center mb-16 px-6">
        <motion.h2 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="text-5xl md:text-7xl font-bold mb-6"
        >
          Visual <span className="text-red-500">Delights</span>
        </motion.h2>
        <p className="text-gray-400 text-lg">A glimpse into our culinary artistry.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Row 1 - Left to Right */}
        <div className="flex gap-6 w-max animate-marquee whitespace-nowrap">
          {[...row1, ...row1, ...row1].map((img, i) => (
            <div key={i} className="w-[280px] md:w-[400px] h-[280px] flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl">
              <img src={img} className="w-full h-full object-cover hover:scale-110 transition duration-700" alt="Dish" />
            </div>
          ))}
        </div>

        {/* Row 2 - Right to Left */}
        <div className="flex gap-6 w-max animate-marquee-reverse whitespace-nowrap mt-4">
          {[...row2, ...row2, ...row2].map((img, i) => (
            <div key={i} className="w-[280px] md:w-[400px] h-[280px] flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl">
              <img src={img} className="w-full h-full object-cover hover:scale-110 transition duration-700" alt="Dish" />
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
