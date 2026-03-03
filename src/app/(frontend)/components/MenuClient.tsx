"use client";

import { motion } from "framer-motion";
import Footer from "./Footer";
import Header from "./Header";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";

import type { Menu as MenuItem } from "@/payload-types";

export default function MenuClient({ menu }: { menu: MenuItem[] }) {
  const { addToCart } = useCart();
  const router = useRouter();
  return (
    <main className="min-h-screen bg-neutral-950 text-white px-6 py-24">
<Header/>
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold text-center mb-20"
      >
        Our <span className="text-red-500">Menu</span>
      </motion.h1>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-12">

        {menu.map((item: MenuItem, index: number) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-3 transition duration-500"
          >

            {item.image && typeof item.image === "object" && (
              <img
                src={item.image.url || ""}
                className="w-full h-72 object-cover"
                alt={item.title}
              />
            )}

            <div className="p-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>
                <span className="text-red-500 font-bold text-lg">
                  ₹ {item.price}
                </span>
              </div>

              <p className="text-gray-400 mb-6">
                {item.description}
              </p>
              <button
                onClick={() => {
                  addToCart(item as any);
                  router.push("/checkout");
                }}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold transition duration-300"
              >
                Order Now
              </button>
            </div>

          </motion.div>
        ))}

      </div>
<Footer/>
    </main>
  );
}