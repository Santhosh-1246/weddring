"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#faf8f5] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[360px] sm:h-[480px] lg:h-[580px] w-full"
          >
            <div className="absolute inset-0 bg-[#d4af37] transform translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 rounded-sm" />
            <Image
              src="/images/3.jpg"
              alt="Weddring Photography Studio"
              fill
              className="object-cover relative z-10 rounded-sm hover:scale-[1.01] transition-all duration-700 shadow-xl"
            />
            <div className="absolute bottom-4 right-4 sm:-bottom-6 sm:-right-6 md:-bottom-8 md:-right-8 z-20 bg-white p-4 sm:p-6 md:p-8 border-l-4 border-[#d4af37] shadow-2xl rounded-sm">
              <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl text-[#d4af37] mb-1 font-bold">10+</h3>
              <p className="text-gray-700 uppercase tracking-widest text-xs sm:text-sm font-semibold">Years of<br />Experience</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <span className="text-[#d4af37] tracking-[0.2em] text-xs sm:text-sm uppercase font-semibold">Our Story</span>
              <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-gray-900 mt-2 sm:mt-4 mb-4 sm:mb-6 leading-tight font-semibold">
                Authentic moments, <br />artfully captured.
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>
                At Weddring Photography, we believe that the most beautiful images are the ones you don't realize are being taken. We are visual storytellers based in Chennai, dedicated to documenting the raw, unfiltered emotions of your most special day.
              </p>
              <p>
                Our approach blends fine art with documentary-style photography. We step back to let your story unfold naturally, while using our expertise in light, composition, and timing to create cinematic masterpieces that feel incredibly intimate and luxurious.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-gray-200">
              <div>
                <h4 className="font-playfair text-2xl sm:text-3xl text-gray-900 font-bold mb-1">300+</h4>
                <p className="text-[#d4af37] text-xs sm:text-sm uppercase tracking-wider font-medium">Weddings Covered</p>
              </div>
              <div>
                <h4 className="font-playfair text-2xl sm:text-3xl text-gray-900 font-bold mb-1">100%</h4>
                <p className="text-[#d4af37] text-xs sm:text-sm uppercase tracking-wider font-medium">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
