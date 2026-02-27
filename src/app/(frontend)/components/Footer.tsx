import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-gray-400 pt-20 pb-10 px-6 relative z-40">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Luxury <span className="text-red-500">Dining</span>
          </h3>
          <p className="text-sm leading-relaxed">
            Experience world-class dining with premium ingredients,
            elegant ambiance, and exceptional service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/" className="hover:text-red-500 transition">
              Home
            </Link>
            <Link href="/menu" className="hover:text-red-500 transition">
              Menu
            </Link>
            <Link href="/about" className="hover:text-red-500 transition">
              About
            </Link>
            <Link href="/reservation" className="hover:text-red-500 transition">
              Reservation
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p className="text-sm">123 Luxury Street</p>
          <p className="text-sm">Kochi, Kerala</p>
          <p className="text-sm mt-2">+91 98765 43210</p>
          <p className="text-sm">info@luxurydining.com</p>
        </div>

        {/* Opening Hours */}
        <div>
          <h4 className="text-white font-semibold mb-4">Opening Hours</h4>
          <p className="text-sm">Mon - Fri: 10 AM - 11 PM</p>
          <p className="text-sm">Saturday: 9 AM - 12 AM</p>
          <p className="text-sm">Sunday: 9 AM - 10 PM</p>
        </div>

      </div>

      <div className="border-t border-neutral-800 mt-16 pt-6 text-center text-sm">
        © {new Date().getFullYear()} Luxury Dining. All rights reserved.
      </div>
    </footer>
  );
}