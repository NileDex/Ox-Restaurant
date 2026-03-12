import React from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

const Hours = () => {
  return (
    <section className="py-24 bg-dark px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-dark-lighter border border-gold/30 p-12 rounded-sm text-center relative overflow-hidden"
        >
          {/* Decorative Background */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
          
          <Clock className="mx-auto text-gold mb-6" size={48} />
          <h2 className="text-4xl font-serif text-white mb-8">Opening Hours</h2>
          
          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-white/60 uppercase tracking-widest text-[10px] font-bold">Mon — Wed</span>
              <span className="text-gold font-serif text-lg">3:00 PM — 2:00 AM</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-white/60 uppercase tracking-widest text-[10px] font-bold">Thu — Sun</span>
              <span className="text-gold font-serif text-lg">3:00 PM — 4:00 AM</span>
            </div>
          </div>

          <p className="mt-10 text-white/40 text-sm italic">
            * Hours may vary on public holidays.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hours;
