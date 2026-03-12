import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweoYzh6GqAKzZnrwcDd5wF1e4C1lX9eXFMoFa316ZnfIHMNTfPNneCxcxq6iGVCkxwMxUvOb2WZuSoya2x4xwfbY9LNASyw1nsAIfEccon1IfaBOtzCU83BCx8fs6fcRDpRVo-4NwYGxk2vN=w1200"
          alt="Ox Restaurant & Lounge"
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif shimmer-text mb-6 leading-tight"
        >
          Where Every Moment Becomes a Memory
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/80 text-lg md:text-xl uppercase tracking-[0.2em] font-light mb-12"
        >
          Premium Dining · Craft Cocktails · Shisha Lounge · Victoria Island, Lagos
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href="#menu"
            className="w-full md:w-auto px-10 py-4 border border-gold text-gold font-semibold uppercase tracking-widest hover:bg-gold/10 transition-all duration-300"
          >
            View Menu
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-gold/50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
