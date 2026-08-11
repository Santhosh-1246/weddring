"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";

export default function Films() {
  return (
    <section id="films" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] text-sm uppercase font-semibold">Cinematography</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-gray-900 mt-3 font-semibold">Featured Films</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-base">
            Relive the magic of your special day through our carefully crafted cinematic wedding films. We blend emotion, music, and stunning visuals to tell your unique love story.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Featured Video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 relative aspect-video bg-gray-900 group cursor-pointer overflow-hidden rounded-sm shadow-lg border border-gray-100"
          >
            <video
  src="https://res.cloudinary.com/cieltdkh/video/upload/v1786451756/herov1.mp4"
  autoPlay
  muted
  loop
  playsInline
  onClick={() => window.open("https://res.cloudinary.com/cieltdkh/video/upload/v1786451756/herov1.mp4","_blank")}
  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700 cursor-pointer"
/>

<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
  <div className="w-15 h-15 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center pl-1 border border-white/50 group-hover:bg-[#d4af37] group-hover:border-[#d4af37] transition-all duration-300 shadow-lg">
    <Play className="text-white fill-white" size={30} />
  </div>
</div>

<div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white pointer-events-none">
  <span className="text-[#d4af37] text-xs font-semibold uppercase tracking-widest mb-2 block">
    OUTDOOR SHOOT
  </span>

  <h3 className="font-playfair text-3xl font-semibold">
  </h3>
</div>
          </motion.div>

          {/* Secondary Videos */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative aspect-video bg-gray-900 group cursor-pointer overflow-hidden rounded-sm shadow-md border border-gray-100"
          >
            <video
            src="https://res.cloudinary.com/cieltdkh/video/upload/v1786451808/herov2.mp4"
            autoPlay
            muted
            loop
            playsInline
            onClick={() => window.open("https://res.cloudinary.com/cieltdkh/video/upload/v1786451808/herov2.mp4", "_blank")}
            className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700 cursor-pointer"
/>

<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
  <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center pl-1 border border-white/50 group-hover:bg-[#d4af37] group-hover:border-[#d4af37] transition-all duration-300 shadow-lg">
    <Play className="text-white fill-white" size={24} />
  </div>
</div>

<div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white pointer-events-none">
  <h3 className="font-playfair text-xl font-semibold">
    MITHRA'S TRAILER
  </h3>
</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative aspect-video bg-gray-900 group cursor-pointer overflow-hidden rounded-sm shadow-md border border-gray-100"
          >
            <video
            src="https://res.cloudinary.com/cieltdkh/video/upload/v1786451845/herov3.mp4"
            autoPlay
            muted
            loop
            playsInline
            onClick={() => window.open("https://res.cloudinary.com/cieltdkh/video/upload/v1786451845/herov3.mp4", "_blank")}
            className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700 cursor-pointer"
/>

<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
  <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center pl-1 border border-white/50 group-hover:bg-[#d4af37] group-hover:border-[#d4af37] transition-all duration-300 shadow-lg">
    <Play className="text-white fill-white" size={20} />
  </div>
</div>

<div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white pointer-events-none">
  <h3 className="font-playfair text-xl font-semibold">
    POOVARASU & HARSHINI
  </h3>
</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
