"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    location: "",
    type: "",
    details: ""
  });
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct WhatsApp message
    const message = `*New Inquiry from Website*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Date:* ${formData.date || 'Not specified'}%0A*Location:* ${formData.location || 'Not specified'}%0A*Event Type:* ${formData.type || 'Not specified'}%0A*Details:* ${formData.details || 'None'}`;

    // Open WhatsApp
    window.open(`https://wa.me/917448845078?text=${message}`, '_blank');

    // Show offer modal
    setShowModal(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      location: "",
      type: "",
      details: ""
    });
  };

  return (
    <section id="contact" className="py-24 bg-[#faf8f5] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 border border-gray-200/80 rounded-sm shadow-xl">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] tracking-[0.2em] text-sm uppercase font-semibold">Inquire</span>
            <h2 className="font-playfair text-4xl md:text-5xl text-gray-900 mt-3 mb-4 font-semibold">Let's Create Your Story</h2>
            <p className="text-gray-600">We take a limited number of weddings each year to ensure the highest quality experience.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors rounded-sm"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors rounded-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors rounded-sm"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Event Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors rounded-sm [color-scheme:light]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Event Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors rounded-sm"
                  placeholder="e.g., Chennai, Goa, Udaipur"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Event Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors rounded-sm appearance-none"
                >
                  <option value="">Select an option...</option>
                  <option value="wedding">Wedding</option>
                  <option value="pre-wedding">Pre-Wedding Shoot</option>
                  <option value="maternity">Maternity</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gray-700 font-semibold">Tell us about your day</label>
              <textarea
                rows={4}
                name="details"
                value={formData.details}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-gray-200 focus:border-[#d4af37] text-gray-900 px-4 py-3 outline-none transition-colors resize-none rounded-sm"
                placeholder="Share a bit about yourselves, your venue, your vision..."
              ></textarea>
            </div>

            <div className="pt-4 text-center">
              <button
                type="submit"
                className="px-10 py-4 bg-[#d4af37] text-white font-medium hover:bg-black transition-all duration-300 uppercase tracking-widest text-sm w-full md:w-auto rounded-sm shadow-md"
              >
                Send Inquiry
              </button>
            </div>
          </form>

          {/* Direct Contact Options */}
          <div className="mt-16 pt-12 border-t border-gray-200 text-center">
            <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-6">Or Reach Out Directly</p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a
                href="https://wa.me/917448845078"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-800 hover:text-[#25D366] transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-[#25D366] transition-colors shadow-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <span className="font-medium text-sm">WhatsApp Us</span>
              </a>
              <a
                href="https://www.instagram.com/weddring_photographz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-800 hover:text-[#E1306C] transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-[#E1306C] transition-colors shadow-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                </div>
                <span className="font-medium text-sm">Follow on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Success & Offer Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white border border-gray-200 p-8 md:p-12 max-w-lg w-full text-center shadow-2xl rounded-sm z-10"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              <div className="w-20 h-20 mx-auto bg-[#d4af37]/10 rounded-full flex items-center justify-center mb-6 border border-[#d4af37]/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#d4af37]"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>
              </div>

              <span className="text-[#d4af37] tracking-[0.2em] text-xs uppercase font-semibold block mb-2">Exclusive Offer Unlocked!</span>
              <h3 className="font-playfair text-3xl text-gray-900 font-semibold mb-4">Thank You!</h3>

              <p className="text-gray-600 leading-relaxed mb-8 text-sm">
                Your inquiry has been sent to our WhatsApp successfully.
                <br /><br />
                As a special token of our appreciation, we are thrilled to offer you a <span className="text-[#d4af37] font-semibold">Complimentary Premium 12x18 Framed Portrait</span> when you finalize your wedding booking with us.
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="px-8 py-3 bg-[#d4af37] text-white font-medium hover:bg-black transition-all duration-300 w-full rounded-sm"
              >
                Close & Continue
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
