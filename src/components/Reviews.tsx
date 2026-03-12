import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Chizzy Ofodile',
    role: 'Local Guide · 41 reviews',
    date: '4 months ago',
    text: 'My colleagues and I had a swell dinner at OX Resto Bar... Apple Ginger Mojito and the Chicken Suya Burger were bursting with flavor... solid 10/10 across the board.',
    rating: 5,
    price: '₦50,000+'
  },
  {
    name: 'Anonymous',
    role: 'Guest',
    date: '6 months ago',
    text: 'I really love the aesthetics of this restaurant. From the entrance, the lounge and restaurant, everything looks so good... complimentary bread which tasted so good.',
    rating: 5,
    price: '₦30,000–35,000'
  },
  {
    name: 'Jonathan Ayodele',
    role: 'Local Guide · 84 reviews',
    date: 'a year ago',
    text: 'Atmosphere was just right — classy but still super relaxed... food was amazing! Their cocktails? Absolutely on point. The lounge area was cozy and perfect for chilling.',
    rating: 5,
    price: '₦18,000–20,000'
  },
  {
    name: 'Paris Tett',
    role: 'Local Guide · 39 reviews',
    date: '7 months ago',
    text: 'If you like quiet luxurious restaurant, bar and shisha lounge, with beautiful interior and exterior, this is the place in Lagos!!! Good prices for champagne, shisha, drinks and food.',
    rating: 5,
    price: '₦20,000+'
  },
  {
    name: 'Stephanie Rose',
    role: '6 reviews',
    date: 'a year ago',
    text: 'The lamb chops are to die for — I had them twice in a row! The Mango Daiquiri is incredible! Our waiter Isaac was fantastic — super attentive and genuinely friendly.',
    rating: 5,
    price: '₦20,000+'
  },
  {
    name: 'Swazi Thabethe',
    role: 'Local Guide',
    date: 'a month ago',
    text: 'Went for a late dinner on a Sunday evening. Food and cocktails were absolutely delicious. Great service.',
    rating: 5,
    price: '₦40,000–50,000'
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-white mb-4 shimmer-text"
            >
              What Our Guests Say
            </motion.h2>
            <p className="text-white/60 uppercase tracking-widest text-sm">Real stories from our valued guests</p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center space-x-4 bg-white/5 border border-gold/20 p-6 rounded-sm"
          >
            <div className="text-4xl font-serif text-gold">4.4</div>
            <div className="flex flex-col">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />)}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">1,590 Google Reviews</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative flex overflow-x-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-12">
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="mx-4 w-[350px] md:w-[450px] flex-shrink-0 bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-sm hover:border-gold/50 transition-all duration-500 group gold-glow-hover"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-white font-serif text-xl mb-1">{review.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">{review.role}</p>
                </div>
                <div className="flex text-gold">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill={j < review.rating ? "currentColor" : "none"} />
                  ))}
                </div>
              </div>
              
              <p className="text-white/70 text-sm leading-relaxed mb-6 italic line-clamp-4">
                "{review.text}"
              </p>
              
              <div className="flex justify-between items-center pt-6 border-t border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-white/30">{review.date}</span>
                <span className="bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {review.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
};

export default Reviews;
