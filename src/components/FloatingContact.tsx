"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import { useState } from "react";

export default function FloatingContact() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const whatsappNumber = "+917448845078";
  const callNumber = "+917448845078";

  const waMessage = encodeURIComponent("Hello, I'm interested in your photography services. I'd like to know more details.");
  const waUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${waMessage}`;
  const callUrl = `tel:${callNumber}`;

  const buttons = [
    {
      id: "whatsapp",
      label: "Chat on WhatsApp",
      url: waUrl,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
      ),
      bgColor: "bg-[#25D366]",
      textColor: "text-white",
      hoverShadow: "hover:shadow-[0_0_15px_rgba(37,211,102,0.6)]",
    },
    {
      id: "call",
      label: "Call Us",
      url: callUrl,
      icon: <Phone size={24} />,
      bgColor: "bg-[#d4af37]",
      textColor: "text-[#0a0a0a]",
      hoverShadow: "hover:shadow-[0_0_15px_rgba(212,175,55,0.6)]",
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end space-y-4">
      {buttons.map((btn) => (
        <div key={btn.id} className="relative flex items-center">
          <AnimatePresence>
            {hoveredButton === btn.id && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-full mr-4 whitespace-nowrap bg-[#1a1a1a] text-[#fdfbf7] text-sm px-4 py-2 rounded-lg border border-[#fdfbf7]/10 shadow-lg pointer-events-none hidden md:block"
              >
                {btn.label}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.a
            href={btn.url}
            target={btn.id === "whatsapp" ? "_blank" : undefined}
            rel={btn.id === "whatsapp" ? "noopener noreferrer" : undefined}
            aria-label={btn.label}
            onMouseEnter={() => setHoveredButton(btn.id)}
            onMouseLeave={() => setHoveredButton(null)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-shadow duration-300 ${btn.bgColor} ${btn.textColor} ${btn.hoverShadow}`}
          >
            {btn.icon}
          </motion.a>
        </div>
      ))}
    </div>
  );
}
