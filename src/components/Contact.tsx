import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-dark-lighter px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Details */}
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif text-white mb-12"
            >
              Find Us In <br />
              <span className="text-gold">Victoria Island</span>
            </motion.h2>

            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start space-x-6"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Address</h4>
                  <p className="text-white/60 leading-relaxed">
                    31 Kofo Abayomi St, Victoria Island, <br />
                    Lagos 106104, Lagos, Nigeria
                  </p>
                  <p className="text-gold/60 text-xs mt-2 uppercase tracking-widest">CCPC+C4 Lagos, Nigeria</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start space-x-6"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Phone</h4>
                  <a href="tel:+2349044444454" className="text-white/60 hover:text-gold transition-colors text-lg">
                    +234 904 444 4454
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start space-x-6"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">WhatsApp</h4>
                  <a 
                    href="https://wa.me/2349044444454" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-gold transition-colors text-lg"
                  >
                    Chat with our concierge
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 h-[500px] rounded-sm overflow-hidden border border-gold/20 gold-glow"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.728243166687!2d3.418342775870624!3d6.428965024255734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8ad0f339589d%3A0x8690666018314644!2sOx%20Restaurant%20%26%20Lounge!5e0!3m2!1sen!2sng!4v1710280000000!5m2!1sen!2sng"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/2349044444454"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform gold-glow"
      >
        <MessageCircle size={32} />
      </a>
    </section>
  );
};

export default Contact;
