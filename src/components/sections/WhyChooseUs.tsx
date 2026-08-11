"use client";

import { motion } from "framer-motion";
import { Star, Clock, Shield, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: Sparkles,
    title: "Emotion-Driven Storytelling",
    description: "We focus on capturing genuine moments and authentic emotions rather than posed, artificial smiles."
  },
  {
    icon: Star,
    title: "Premium Experience",
    description: "From the first consultation to the final album delivery, we provide a luxurious, stress-free experience."
  },
  {
    icon: Shield,
    title: "High-End Equipment",
    description: "We use state-of-the-art cameras, lenses, and lighting to ensure your photos look cinematic and pristine."
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Your fully edited, high-resolution galleries and films are delivered on time, every time."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#faf8f5] border-y border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-[#d4af37] tracking-[0.2em] text-sm uppercase font-semibold">The Weddring Difference</span>
            <h2 className="font-playfair text-4xl md:text-5xl text-gray-900 leading-tight font-semibold">
              Why couples trust us with their biggest day
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              Choosing a wedding photographer is about trusting someone to document a day that can never be repeated. We honor that trust with unparalleled dedication to our craft.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-3 bg-white p-6 rounded-sm border border-gray-100 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-[#faf8f5] flex items-center justify-center border border-gray-200 shadow-xs">
                    <Icon className="text-[#d4af37]" size={20} />
                  </div>
                  <h4 className="font-playfair text-xl text-gray-900 font-semibold">{reason.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
