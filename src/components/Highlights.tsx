import React from 'react';
import { motion } from 'motion/react';

const signatures = [
  {
    name: 'Strawberry Daiquiri',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweqBOBKjO1tM8G75nAguctMGucCl7gEefgDZ1gTHUNGzz52NE1qdVggRpPjml2U3WcxKbU5ezAifYK_WV1OXGr_vtJyAykB2dv0emUfve1u5JCFqHzhm94hJBGFzWYK3LGI9IKHzKQ=w400',
    popular: true
  },
  {
    name: 'Chicken Alfredo Pasta',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweqBpMqyILikzsqY35SxyryAGKBj1ARvp6EYZ6BiHgJhuVOa3JVPKpJ9_UBOYoMLROIwdDO3kHiorWEaTyb5XCQB3-Sw93QQNEaPvDTlzMzErQL5BKIArDmERY59riLZNWiUplo=w400',
    popular: true
  },
  {
    name: 'Red Mojito',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepmx8AHc_yeolYf5T3PjNB2pDeCiiXspXneCkbaGm8cHaeiNcCwTrWWQuzYGaXsug48OtZgq9fLgfi8NoGozqFWe_uZXTGKixjcdrSB9H8x2yHvboffREn8g0ilPHlHWKJ_xzeM=w400',
    popular: false
  },
  {
    name: 'Spaghetti Bolognese',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerJtOVJOrgtbCWyY2KmImtyHtiQHHT08DKiK6tqk51DY7jI76YXoxEeodMi4pLHxvDMEwsOTPOW1w2PrmXJj0qUWZ-naW1rRMNHXY6ju1NUeE58dESjKpXiNZQ-xY5d07XXdxE=w400',
    popular: true
  },
  {
    name: 'Ox Premium Burger',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweqWrD4cFQNTj5DBmzJ_ikZQSX09jNKL0U1bIITTxoFygHuAIwAVkNQ_7uF-RnnMAVe6FCCQG79DNgC-Cp0Kk8CgsUSTbEQYCv9czOW5e7NZl_piCvmT-vQgo0jZV2LIT5TSRj8eIQ=w400',
    popular: true
  },
  {
    name: 'Steak Sandwich',
    image: 'https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=400',
    popular: false
  }
];

const Highlights = () => {
  return (
    <section className="py-24 bg-dark-lighter px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-white mb-4"
          >
            Our Signatures
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            className="h-1 bg-gold mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatures.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden aspect-[4/5] gold-glow-hover transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              
              {item.popular && (
                <div className="absolute top-4 right-4 bg-gold/90 text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-[0_0_10px_rgba(201,168,76,0.5)]">
                  Popular
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors">
                  {item.name}
                </h3>
                <div className="w-0 group-hover:w-full h-[1px] bg-gold transition-all duration-500 mt-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
