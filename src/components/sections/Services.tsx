"use client";

import { motion } from "framer-motion";
import { Camera, Video, Image as ImageIcon, Heart, Plane, Baby, Users, Film } from "lucide-react";

const services = [
  { title: "Wedding Photography", description: "Comprehensive, premium coverage of your wedding day with a blend of fine-art and documentary styles.", icon: Camera },
  { title: "Cinematography", description: "Cinematic wedding films that capture the essence, vows, and emotions in breathtaking detail.", icon: Video },
  { title: "Candid Moments", description: "Unobtrusive documentation of the real, unscripted emotions as they happen.", icon: ImageIcon },
  { title: "Pre-Wedding", description: "Artistic portrait sessions that tell your love story before the big day.", icon: Heart },
  { title: "Destination Weddings", description: "Expert coverage for destination celebrations worldwide, handling complex logistics seamlessly.", icon: Plane },
  { title: "Maternity", description: "Elegant and intimate photography celebrating the beginning of new life.", icon: Baby },
  { title: "Couple Portraits", description: "Stylized, editorial-quality portrait sessions for couples.", icon: Users },
  { title: "Traditional Events", description: "Respectful and thorough documentation of cultural rituals and ceremonies.", icon: Film },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] text-sm uppercase font-semibold">What We Do</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-gray-900 mt-3 font-semibold">Our Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-[#faf8f5] p-8 border border-gray-100 rounded-sm hover:border-[#d4af37] transition-all duration-500 shadow-sm hover:shadow-xl group"
              >
                <div className="w-14 h-14 bg-white border border-gray-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#d4af37] group-hover:border-[#d4af37] transition-all duration-500 shadow-sm">
                  <Icon className="text-[#d4af37] group-hover:text-white transition-colors duration-500" size={24} />
                </div>
                <h3 className="font-playfair text-xl text-gray-900 mb-3 font-semibold">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
