import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Accessibility, 
  UtensilsCrossed, 
  Sparkles, 
  GlassWater, 
  Clock, 
  Home, 
  Users, 
  CreditCard, 
  Baby, 
  Car 
} from 'lucide-react';

const categories = [
  { id: 'accessibility', name: 'Accessibility', icon: <Accessibility size={20} />, items: ['Wheelchair-accessible car park', 'Wheelchair-accessible entrance', 'Wheelchair-accessible seating', 'Wheelchair-accessible toilet'] },
  { id: 'service', name: 'Service Options', icon: <UtensilsCrossed size={20} />, items: ['Outdoor seating', 'Delivery', 'Takeaway', 'Dine-in'] },
  { id: 'highlights', name: 'Highlights', icon: <Sparkles size={20} />, items: ['Fireplace', 'Live Music', 'Sport', 'Great Cocktails', 'Great Wine List', 'Great Beer', 'Great Coffee', 'Great Dessert', 'Great Tea'] },
  { id: 'offerings', name: 'Offerings', icon: <GlassWater size={20} />, items: ['Alcohol', 'Beer', 'Cocktails', 'Coffee', 'Wine', 'Spirits', 'Happy-hour drinks & food', 'Late-night food', 'Vegan options', 'Vegetarian options', 'Private dining room', 'Small plates', 'Quick bite'] },
  { id: 'dining', name: 'Dining Options', icon: <Clock size={20} />, items: ['Brunch', 'Lunch', 'Dinner', 'Catering', 'Dessert', 'Table service'] },
  { id: 'amenities', name: 'Amenities', icon: <Home size={20} />, items: ['Bar on site', 'Toilet', 'Free Wi-Fi'] },
  { id: 'atmosphere', name: 'Atmosphere', icon: <Sparkles size={20} />, items: ['Casual', 'Cosy', 'Romantic', 'Trendy', 'Upmarket'] },
  { id: 'crowd', name: 'Crowd', icon: <Users size={20} />, items: ['Groups', 'Tourists'] },
  { id: 'payments', name: 'Payments', icon: <CreditCard size={20} />, items: ['Credit cards', 'Debit cards', 'NFC / Tap-to-pay'] },
  { id: 'children', name: 'Children', icon: <Baby size={20} />, items: ['High chairs available'] },
  { id: 'parking', name: 'Parking', icon: <Car size={20} />, items: ['Free street parking', 'Free parking lot', 'Paid parking lot', 'Valet parking', 'Plenty of parking'] },
];

const Amenities = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section className="py-24 bg-dark-lighter px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Amenities & Info</h2>
          <div className="h-1 w-24 bg-gold mx-auto" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <div className="lg:w-1/3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 gap-2 sticky top-24 h-fit no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center space-x-4 px-6 py-4 rounded-sm transition-all duration-300 whitespace-nowrap ${
                  activeCategory.id === cat.id 
                    ? 'bg-gold text-black gold-glow' 
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {cat.icon}
                <span className="text-xs uppercase tracking-widest font-bold">{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:w-2/3 bg-white/5 border border-white/10 p-10 rounded-sm min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-4 mb-8 text-gold">
                  {activeCategory.icon}
                  <h3 className="text-2xl font-serif text-white">{activeCategory.name}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeCategory.items.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center space-x-3 text-white/70"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                      <span className="text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
