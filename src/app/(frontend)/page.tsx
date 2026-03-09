import config from "@payload-config";
import { getPayload } from "payload";
import type { Media, Menu as MenuItem } from "@/payload-types";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AboutSection from "./components/AboutSection";
import AnimatedSection from "./components/AnimatedSection";
import MenuSection from "./components/MenuSection";
import ParallaxImage from "./components/ParallaxImage";
import FeaturesSection from "./components/FeaturesSection";
import GallerySection from "./components/GallerySection";

export default async function HomePage() {
  const payload = await getPayload({ config });

 /* ================= GET ONLY SIGNATURE MENU ================= */

/* ================= GET ONLY SIGNATURE MENU ================= */

// 1️⃣ Find signature category
const signatureCategory = await payload.find({
  collection: "categories",
  where: {
    slug: {
      equals: "signature",
    },
  },
});

const signatureId = signatureCategory.docs[0]?.id;

// 2️⃣ If category exists, get menu items from it
let menu: MenuItem[] = [];

if (signatureId) {
  const menuData = await payload.find({
    collection: "menu",
    where: {
      category: {
        equals: signatureId,
      },
      available: {
        equals: true, // optional but recommended
      },
    },
  });

  menu = menuData.docs;
}



  

  const homepageData = await payload.find({
    collection: "homepage",
    depth: 1,
  });

  const heroVideo = homepageData.docs[0]?.heroVideo as Media | null;

  return (
    <main className="min-h-screen bg-neutral-950 text-white overflow-x-hidden scroll-smooth selection:bg-red-500 selection:text-white">
      <Header/>

      {/* ================= HERO ================= */}
     <section className="relative h-screen w-full flex items-center justify-center text-center px-6 overflow-hidden">

  {/* Video */}
  {heroVideo && typeof heroVideo === "object" && (
    <video
      autoPlay
      loop
      muted
      playsInline
      className="fixed inset-0 w-full h-full object-cover z-0"
    >
      <source src={heroVideo.url || ""} type="video/mp4" />
    </video>
  )}

  {/* Dark Overlay */}
  <div className="fixed inset-0 bg-black/60 z-10" />

  {/* Content */}
  <div className="relative z-20 max-w-5xl mx-auto">

    <h1 className="text-5xl md:text-8xl font-bold leading-tight">
      Experience <span className="text-red-500">Luxury Dining</span>
    </h1>

    <p className="text-gray-300 text-lg md:text-xl mt-6 max-w-2xl mx-auto">
      Crafted with passion. Served with elegance.
      Discover unforgettable flavors made from premium ingredients.
    </p>

    <div className="flex justify-center gap-6 mt-10 flex-wrap">
      <Link
        href="/menu"
        className="px-10 py-4 bg-red-500 rounded-full hover:bg-red-600 hover:scale-105 transition-all duration-300 font-semibold shadow-lg shadow-red-500/20"
      >
        Explore Menu
      </Link>

      <Link
        href="/reservation"
        className="px-10 py-4 border border-white/40 rounded-full hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 backdrop-blur-sm"
      >
        Reserve Table
      </Link>
    </div>

  </div>

</section>
      {/* ================= MENU ================= */}
 

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <div className="relative z-30 bg-neutral-950">
        
        {/* ================= ABOUT ================= */}
        <AnimatedSection>
          <AboutSection />
        </AnimatedSection>
        
        {/* ================= FEATURES ================= */}
        <FeaturesSection />

        {/* ================= MENU ================= */}
        <MenuSection menu={menu} />
        
        {/* ================= GALLERY ================= */}
        <GallerySection />

        <ParallaxImage src="/media/el.jpg" />
        
        <AnimatedSection>
          <section className="relative bg-black text-center px-6 py-32 overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-red-600/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/20 blur-[120px] rounded-full"></div>

            <div className="relative z-10 max-w-4xl mx-auto">

              {/* Heading */}
              <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                Ready To Experience{" "}
                <span className="bg-gradient-to-r from-red-500 via-yellow-400 to-red-600 bg-clip-text text-transparent">
                  Luxury Dining?
                </span>
              </h2>

              {/* Paragraph */}
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                Reserve your table now and enjoy world-class cuisine,
                premium ambiance, and unforgettable moments.
              </p>

              {/* Image Reveal */}
              <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-2xl mb-12 group">

                <img
                  src="/media/sit.jpg"
                  alt="Luxury Dining"
                  className="w-full h-auto transform scale-105 group-hover:scale-100 transition duration-1000 ease-out"
                />

                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition duration-1000"></div>
              </div>

              {/* Button */}
              <Link
                href="/reservation"
                className="inline-block px-12 py-4 text-lg font-semibold rounded-full 
                           bg-gradient-to-r from-red-500 to-yellow-500
                           hover:scale-105 hover:shadow-red-500/40
                           transition duration-500 shadow-lg"
              >
                Book Your Table Now
              </Link>

            </div>
          </section>
        </AnimatedSection>


        {/* ================= TESTIMONIALS ================= */}
        <section className="relative py-32 bg-black text-center px-6 ">

          <h2 className="text-5xl font-bold mb-20">
            Customer <span className="text-red-500">Love</span>
          </h2>

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

            {[
              "Amazing food and ambiance!",
              "Best restaurant experience.",
              "Highly recommended!"
            ].map((text, i) => (
              <div
                key={i}
                className="bg-neutral-900 p-10 rounded-3xl shadow-xl hover:-translate-y-2 transition"
              >
                <p className="text-gray-300 mb-6">{text}</p>
                <p className="text-red-500">⭐⭐⭐⭐⭐</p>
              </div>
            ))}

          </div>

        </section>

        {/* ================= MAP SECTION ================= */}
        <section className="relative bg-neutral-950 py-32 px-6">

          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">
              Visit <span className="text-red-500">Us</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Located in the heart of the city. Experience luxury dining
              in an elegant atmosphere.
            </p>
          </div>

          <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019670408996!2d-122.41941508468128!3d37.77492977975962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5e8b7b0b%3A0x4c1b9f5f1b2b5e6!2sSan%20Francisco!5e0!3m2!1sen!2sus!4v1699999999999"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            ></iframe>

          </div>

        </section>

        <Footer/>
      </div>
    </main>
    
  );
}