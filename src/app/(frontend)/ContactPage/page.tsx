"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        message: formData.get("message"),
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    setLoading(false);

    if (res.ok) {
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
   
    <section className="py-32 bg-neutral-950 text-white px-6">
         <Header/>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6">
            Contact <span className="text-red-500">Us</span>
          </h2>

          <p className="text-gray-400 text-lg">
            Have a question or want to reserve a private event?
            Send us a message and our team will respond shortly.
          </p>
        </motion.div>

        {/* Right Side Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="bg-neutral-900 p-10 rounded-3xl shadow-2xl space-y-6"
        >
          <input
            name="name"
            required
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-neutral-800 border border-neutral-700 focus:border-red-500 outline-none"
          />

          <input
            name="email"
            type="email"
            required
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-neutral-800 border border-neutral-700 focus:border-red-500 outline-none"
          />

          <input
            name="phone"
            placeholder="Phone (Optional)"
            className="w-full p-4 rounded-xl bg-neutral-800 border border-neutral-700 focus:border-red-500 outline-none"
          />

          <textarea
            name="message"
            required
            rows={4}
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-neutral-800 border border-neutral-700 focus:border-red-500 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-500 py-4 rounded-full font-semibold hover:bg-red-600 transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <p className="text-green-500 text-center">
              Message sent successfully!
            </p>
          )}
        </motion.form>

      </div>
      <Footer/>
    </section>
  );
}