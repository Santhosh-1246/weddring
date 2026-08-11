"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const heroImages = [
  { src: "/images/hero4.heic", alt: "Candid emotional wedding moment" },
  { src: "/images/hero1.jpg", alt: "Pre-wedding shoot at golden hour" },
  { src: "/images/hero3.jpg", alt: "Cinematic luxury wedding photography" },
  
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.8, ease: [0.33, 1, 0.68, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[currentImageIndex].src}
              alt={heroImages[currentImageIndex].alt}
              fill
              className="object-cover object-center"
              priority={currentImageIndex === 0}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-white z-10" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-12 relative z-20 text-center flex flex-col items-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        >
          <span className="text-[#d4af37] tracking-[0.3em] text-sm md:text-base uppercase font-semibold mb-4 block drop-shadow">
            Premium Wedding Storytelling
          </span>
          <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-md">
            We capture your <br className="hidden md:block" />
            <span className="font-playfair text-[#d4af37]">Emotions,</span> not images
          </h1>
          <p className="text-gray-100 text-base md:text-lg max-w-2xl mx-auto mb-10 font-light drop-shadow">
            Timeless, cinematic, and deeply personal. We craft your love story into a legacy of beautiful moments.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              href="#contact"
              className="px-8 py-4 bg-[#d4af37] text-white font-medium hover:bg-black transition-all duration-300 w-full sm:w-auto shadow-lg"
            >
              Let's Capture Your Story
            </Link>
            <Link
              href="#portfolio"
              className="px-8 py-4 border border-white/80 text-white font-medium hover:border-[#d4af37] hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
