"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wider">
          <span className="text-white">Luxury</span>{" "}
          <span className="text-red-500">Dining</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-10 text-sm uppercase tracking-widest">
          <Link href="/" className="hover:text-red-500 transition">
            Home
          </Link>
          <Link href="/menu" className="hover:text-red-500 transition">
            Menu
          </Link>
          <Link href="/About" className="hover:text-red-500 transition">
            About
          </Link>
          <Link href="/reservation" className="hover:text-red-500 transition">
            Reservation
          </Link>
          <Link href="/ContactPage" className="hover:text-red-500 transition">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <Link href="/checkout" className="relative group">
            <span className="text-white group-hover:text-red-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/reservation"
            className="hidden md:inline-block px-6 py-2 bg-red-500 rounded-full text-sm hover:bg-red-600 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}