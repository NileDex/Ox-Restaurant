import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Sparkles } from 'lucide-react';

const Reservation = () => {
  const whatsappNumber = "+2349044444454";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\s+/g, '')}`;

  return (
    <section id="reservations" className="py-24 bg-dark relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-burgundy rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-white mb-4 shimmer-text"
          >
            Reserve Your Table
          </motion.h2>
          <p className="text-white/60 uppercase tracking-widest text-sm">Experience the pinnacle of luxury dining</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 p-12 md:p-16 rounded-sm text-center"
        >
          <div className="mb-10">
            <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-6">
              <MessageCircle size={40} />
            </div>
            <h3 className="text-2xl font-serif text-white mb-4">Concierge Reservations</h3>
            <p className="text-white/40 leading-relaxed mb-8">
              To ensure the most personalized experience, all reservations are handled directly by our concierge via WhatsApp.
            </p>
          </div>

          <div className="space-y-6">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full bg-gold text-black font-bold uppercase tracking-[0.2em] py-6 items-center justify-center space-x-3 hover:bg-gold-bright transition-all duration-300 gold-glow group"
            >
              <span>Chat on WhatsApp</span>
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
            </a>
            
            <div className="pt-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2 font-bold">Direct Line</p>
              <a 
                href={`tel:${whatsappNumber}`}
                className="text-3xl md:text-4xl font-serif text-white hover:text-gold transition-colors"
              >
                +234 904 444 4454
              </a>
            </div>
          </div>

          <p className="text-[10px] text-white/40 mt-12 uppercase tracking-widest leading-relaxed">
            Reservations required for dinner service · Walk-ins subject to availability · Dress code: Elegant & Sophisticated
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Reservation;
