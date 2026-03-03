"use client";

import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";

export default function AboutClient({ data }: { data: any }) {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
<Header/>
      {/* HERO */}
      <section className="h-[60vh] flex items-center justify-center text-center bg-black relative">
        <div className="absolute inset-0 bg-black/70" />
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-6xl font-bold"
        >
          About <span className="text-red-500">Our Restaurant</span>
        </motion.h1>
      </section>

      {/* STORY */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Our Story
            </h2>

            <p className="text-gray-400 leading-relaxed">
              {data?.aboutText ||
                "Founded with passion for culinary excellence, our restaurant blends luxury ambiance with world-class flavors. Every dish tells a story crafted with premium ingredients and expert technique."}
            </p>
          </motion.div>

          <motion.img
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            src="/media/pexels-chokniti-khongchum-1197604-2280545.jpg"
            className="rounded-3xl shadow-2xl"
          />

        </div>
      </section>

      {/* CHEF SECTION */}
      <section className="py-24 bg-neutral-900 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12"
        >
          Meet Our Chef
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          <img
            src="/media/pexels-cristian-rojas-7613568.jpg"
            className="rounded-full w-64 h-64 object-cover mx-auto mb-8 shadow-xl"
            alt="Chef"
          />
          <p className="text-gray-400">
            Our head chef brings over 20 years of experience in fine dining,
            blending global inspiration with authentic flavors.
          </p>
        </div>
      </section>
<Footer/>
    </main>
  );
}