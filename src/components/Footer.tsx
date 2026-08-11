import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#faf8f5] pt-20 pb-10 border-t border-gray-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center">
              <div className="relative w-36 h-14 md:w-48 md:h-16">
                <Image
                  src="/images/logo.png"
                  alt="Weddring Photography Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              We capture your emotions, not just images. Premium wedding storytelling based in Chennai, available worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/weddring_photographz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors shadow-xs">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors shadow-xs">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors shadow-xs">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 19.5 12 19.5 12 19.5s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg text-gray-900 font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Films'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-600 hover:text-[#d4af37] text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-lg text-gray-900 font-semibold mb-6">Services</h4>
            <ul className="space-y-4">
              {['Wedding Photography', 'Cinematography', 'Candid Photography', 'Pre-Wedding Shoots', 'Destination Weddings'].map((item) => (
                <li key={item}>
                  <Link href="#services" className="text-gray-600 hover:text-[#d4af37] text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg text-gray-900 font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#d4af37] mt-0.5 shrink-0" />
                <span className="text-gray-600 text-sm">
                Madipakkam,Chennai, Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#d4af37] shrink-0" />
                <span className="text-gray-600 text-sm">+91 744 884 5078</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#d4af37] shrink-0" />
                <span className="text-gray-600 text-sm">weddringphotographz@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Weddring Photography. All rights reserved.
          </p>
          <div className="flex space-x-6 text-gray-500 text-xs">
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
