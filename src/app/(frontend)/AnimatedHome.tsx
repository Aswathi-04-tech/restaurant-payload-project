"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import type { Menu as MenuItem, Media } from "@/payload-types";

export default function AnimatedHome({ menu, heroVideo }: { menu: MenuItem[], heroVideo: Media }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <main className="min-h-screen bg-neutral-950 text-white overflow-x-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center">

        {heroVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={heroVideo.url || ""} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h1 className="text-6xl font-bold">
            Luxury Dining Experience
          </h1>

          <Link
            href="/reservation"
            className="mt-8 inline-block bg-red-500 px-8 py-4 rounded-full"
          >
            Reserve Table
          </Link>
        </motion.div>
      </section>

      {/* MENU */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {menu.map((item: MenuItem, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white text-black rounded-3xl overflow-hidden"
            >
              {item.image && typeof item.image === "object" && (
                <img
                  src={item.image.url || ""}
                  className="w-full h-72 object-cover"
                  alt={item.title}
                />
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PARALLAX ABOUT */}
      <section ref={ref} className="py-32 bg-neutral-900">
        <motion.div
          style={{ y }}
          className="max-w-5xl mx-auto"
        >
          <img
            src="/media/shutterstock_1291051588-min-1.jpg"
            className="rounded-3xl"
            alt="About"
          />
        </motion.div>
      </section>

    </main>
  );
}