"use client";

import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import Header from "./Header";
import Footer from "./Footer";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function CheckoutClient() {
  const { cart, totalAmount, clearCart, removeFromCart, updateQuantity } = useCart();
  const [loading, setLoading] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);

    try {
      const orderData = {
        customerName: formData.customerName,
        phone: formData.phone,
        address: formData.address,
        items: cart.map((item) => ({
          title: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount: totalAmount,
        paymentStatus: "pending",
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        setOrdered(true);
        clearCart();
        setTimeout(() => {
          router.push("/");
        }, 3000);
      } else {
        const err = await res.json();
        alert("Failed to place order: " + (err.errors?.[0]?.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("An error occurred while placing the order.");
    } finally {
      setLoading(false);
    }
  };

  if (ordered) {
    return (
      <main className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-neutral-900 p-12 rounded-3xl shadow-2xl max-w-md w-full"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Order Placed!</h2>
          <p className="text-gray-400 mb-8">
            Thank you for your order. Our team is preparing your delicious meal.
          </p>
          <p className="text-sm text-red-500 font-semibold uppercase tracking-widest">
            Redirecting to home...
          </p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white pt-32 pb-20 px-6">
      <Header />
      
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-12">Your <span className="text-red-500">Cart</span></h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-neutral-900 rounded-3xl">
            <p className="text-2xl text-gray-500 mb-8">Your cart is empty</p>
            <button 
              onClick={() => router.push("/menu")}
              className="px-10 py-4 bg-red-500 rounded-full hover:bg-red-600 transition font-bold"
            >
              Explore Menu
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="bg-neutral-900 p-6 rounded-3xl flex items-center gap-6 shadow-xl">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                      <p className="text-red-500 font-bold">₹ {item.price}</p>
                    </div>

                    <div className="flex items-center gap-4 bg-black/50 p-2 rounded-xl">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:text-red-500"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold">{item.quantity}</span>
                      <button 
                         onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:text-red-500"
                      >
                        +
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-red-500 transition"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                </div>
              ))}
            </div>

            {/* Checkout Form */}
            <div className="bg-neutral-900 p-8 rounded-3xl shadow-xl h-fit sticky top-32">
              <h2 className="text-2xl font-bold mb-8">Delivery Details</h2>
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-medium">Full Name</label>
                  <input 
                    type="text" 
                    name="customerName"
                    required
                    value={formData.customerName}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 focus:border-red-500 outline-none transition"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-medium">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 focus:border-red-500 outline-none transition"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-medium">Delivery Address</label>
                  <textarea 
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 focus:border-red-500 outline-none transition"
                    placeholder="Enter full address"
                  ></textarea>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-400">Total Amount</span>
                    <span className="text-2xl font-bold text-red-500">₹ {totalAmount}</span>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-500/20 transition duration-300"
                  >
                    {loading ? "Placing Order..." : "Confirm & Pay"}
                  </button>
                </div>
              </form>
            </div>

          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
