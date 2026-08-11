"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Pravin & sneha",
    role: "Chennai",
    quote: "Weddring Photography didn't just take pictures; they captured the very soul of our wedding. Looking at our album brings back every tear, every laugh. Truly an investment in memories.",
  },
  {
    name: "Poovarasu & Harshini",
    role: "Destination Wedding, Goa",
    quote: "The team was invisible yet everywhere. The cinematic film they delivered is nothing short of a movie. We cannot recommend them enough for anyone who wants elegant, timeless memories.",
  },
  {
    name: "Rajkumar & Bargavi",
    role: "Bangalore",
    quote: "From our pre-wedding shoot to the final reception, they made us feel so comfortable. The candid shots are our absolute favorites. True artists at work!",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] text-sm uppercase font-semibold">Kind Words</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-gray-900 mt-3 font-semibold">Love Stories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-[#faf8f5] p-10 border border-gray-100 rounded-sm relative shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="absolute top-8 right-8 text-gray-200" size={54} />
              <div className="relative z-10">
                <p className="text-gray-700 italic leading-relaxed mb-8 text-base">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="font-playfair text-xl text-gray-900 font-semibold">{testimonial.name}</h4>
                  <span className="text-[#d4af37] text-sm font-medium">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
