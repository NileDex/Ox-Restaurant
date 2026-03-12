import React from 'react';
import { motion } from 'motion/react';
import { Music, Flame, Wine, Wind, Users, Wifi } from 'lucide-react';

const features = [
  { icon: <Music size={20} />, text: 'Live Music' },
  { icon: <Flame size={20} />, text: 'Fireplace' },
  { icon: <Wine size={20} />, text: 'Craft Cocktails' },
  { icon: <Wind size={20} />, text: 'Shisha' },
  { icon: <Users size={20} />, text: 'Private Dining' },
  { icon: <Wifi size={20} />, text: 'Free Wi-Fi' },
];

const ambienceImages = [
  'https://lh3.googleusercontent.com/geougc-cs/ABOP9pudWSGS5EPfETpPEhWbKnYZUqPWUFnFbvo3Folc1VXAV405sS3fdcHmSZvp0U-xlvlf2-4MwMNbWJ5Cp3Z7LkxMlRdmeFUBhc2zbZtvo1PM6J4htqHCaPOwyeUfuOUdF7UujrR_JBynWxY',
  'https://lh3.googleusercontent.com/geougc-cs/ABOP9pvwkn9DlPHEo9lYRWchyTUozD6uSxbk4hddYGwcm-fFf6kqLJ70gRE5UVP9DHxhpPz36_ADJvW6l6dv58RL6bnXCoN1OU4PVY-ZJIJJaMqDU6XZzh16mFCsIzYbpOlC728c-3EW4M40vb5N',
  'https://lh3.googleusercontent.com/geougc-cs/ABOP9pusmQ936qZrY2pXV7HxwDAMeCggfvFglq3LrfcOgcphAPx_eGBfD5noi0H0I1m8LZrF-O8kpC0Q4w1AyqtDUdFdiWE0L1xsVgCTVUJWUf8fzOyAw0LAR7U8QgxctO0LEH5fSwqqDdJHFEpJ',
  'https://lh3.googleusercontent.com/geougc-cs/ABOP9pt6qPkCOFME_1gzFvFrnfRItIdfbo1QaYyjJGfpyHRJRW0-vfVR9AmG4A5Vru-AeAnSPS98BL1Ne98dNgNXO1KxZIe6mEoQbUwzt8ckkDx7Fe7zPm5Fy_CWpQDuiB0RrwnHMXoLB1V_XOA'
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-dark-lighter px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Text Content */}
        <div className="lg:w-1/2">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight"
          >
            An Experience <br />
            <span className="text-gold italic">Beyond the Plate</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg mb-10 leading-relaxed"
          >
            Immerse yourself in an atmosphere of refined elegance. From our classy indoor lounge to the vibrant outdoor terrace, every corner of Ox is designed to elevate your senses. Enjoy live music, curated shisha blends, and the warmth of our fireplace as you sip on masterfully crafted cocktails.
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center space-x-3 bg-white/5 border border-white/10 p-4 rounded-sm hover:border-gold/50 transition-colors group"
              >
                <span className="text-gold group-hover:scale-110 transition-transform">{f.icon}</span>
                <span className="text-xs uppercase tracking-widest text-white/80">{f.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          {ambienceImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`overflow-hidden rounded-sm gold-glow-hover ${i % 2 === 1 ? 'mt-8' : 'mb-8'}`}
            >
              <img
                src={img}
                alt="Ambience"
                className="w-full h-full object-cover aspect-[4/5] hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
