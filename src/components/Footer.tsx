import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#080808] pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="text-4xl font-serif text-gold tracking-widest leading-none">OX</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold/80 font-light">Restaurant & Lounge</span>
            </div>
            <p className="text-white/40 max-w-md leading-relaxed mb-8">
              Lagos's premier dining experience. A fusion of gourmet cuisine, masterfully crafted cocktails, and an atmosphere of unparalleled luxury in the heart of Victoria Island.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-white/40 hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white/40 hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white/40 hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Menu', 'Experience', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-gold transition-colors text-sm uppercase tracking-widest">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours Summary */}
          <div>
            <h4 className="text-white font-serif text-xl mb-8">Hours</h4>
            <div className="space-y-4">
              <div>
                <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Mon — Wed</p>
                <p className="text-gold font-serif text-lg">3:00 PM — 2:00 AM</p>
              </div>
              <div>
                <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Thu — Sun</p>
                <p className="text-gold font-serif text-lg">3:00 PM — 4:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.2em]">
            © 2025 Ox Restaurant & Lounge. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-white/20 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-white/20 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
