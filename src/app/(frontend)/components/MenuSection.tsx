"use client";

import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";

export default function MenuSection({ menu }: { menu: any[] }) {
  const { addToCart } = useCart();
  const router = useRouter();
  return (
    <section className="bg-black py-32 px-6 z-30 relative">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold"
        >
          Our Signature Dishes
        </motion.h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {menu.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl overflow-hidden shadow-xl"
          >
            <img
              src={item.image?.url}
              className="w-full h-[300px] object-cover"
            />

            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3 text-black">
                {item.title}
              </h3>

              <p className="text-gray-600 mb-6 line-clamp-3">
                {item.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-red-500 font-bold">
                  ₹ {item.price}
                </span>

                <button
                  onClick={() => {
                    addToCart(item);
                    router.push("/checkout");
                  }}
                  className="bg-black text-white px-6 py-2 rounded-full hover:bg-red-500 transition"
                >
                  Order
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}