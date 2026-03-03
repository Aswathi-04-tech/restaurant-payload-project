"use client"; // Important if you have client-side form logic

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ReservationPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, status: "pending" }),
      });

      if (!res.ok) throw new Error("Booking failed");

      setSuccess(true);
      setForm({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "",
        message: "",
      });
    } catch {
      setError("Booking failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center px-6 py-20">
      <Header/>

      <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
        Reserve Your Table
      </h1>

      <p className="text-gray-400 text-center mb-12 max-w-xl">
        Fill in your details and book your dining experience in advance.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800"
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800"
          required
        />

        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800"
            required
          />
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800"
            required
          />
        </div>

        <input
          type="number"
          name="guests"
          placeholder="Number of Guests"
          value={form.guests}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800"
          required
        />

        <textarea
          name="message"
          placeholder="Special Requests (Optional)"
          value={form.message}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800"
        />

        {error && <p className="text-red-400 text-center">{error}</p>}
        {success && <p className="text-green-400 text-center">✅ Booking Confirmed!</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-500 hover:bg-red-600 py-4 rounded-full font-bold transition"
        >
          {loading ? "Booking..." : "Reserve Now"}
        </button>
      </form>
      <Footer/>
    </main>
  );
}