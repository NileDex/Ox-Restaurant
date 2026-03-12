import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const menuImages = [
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwequ-sV5JYsHwew_4Rn4FBr8megwSefM8q3wJ6rxdZbdSFtCOVZahl2_SXoHG4fGRjo9mEbKkC_Oh2u13nyORZq40txRPc8UvSPaxs22dg6LztG5dDx_9StzM7Qo_TzjOB0Skhk=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepsEWaYY0ngz3GDkMHpOWhggYVc4V10HUkeEZW1wAaePv-M8yTkX4sPARpWQIEB0zwxHRDRywofgHgIdcMcKP9DdLt9gPmldSc5aY7qFrIfmdl8RB6TUGPwJ5yzJFCL9Y6_gdEZQA=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerX2M_Ou5xp5weghArscJzlWuPhWHF2N1Sj4sfRMoqZ_azOcG60i4Fjmk2C9_6usPSYxvqRFUUHC-alox42ZkVxxBbmvPPfmfT4zAXM7wfpSPenDdO7NktQgvg6uYPg3lWqhYRa=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAweo8aY5woHz3RZGRMY_gZMRyS6VFhYpCWtENBItR8VcuC0vO0qSrlOPHZEvCMtQHyFQ0G4t_TL4dm8Wef6Ut0eQkM2IMx4kc8uY8cin4By1wqroKzPqxHMej10rQukHBVyppGjg=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepDGPqic-Piqsqy6-X--h6CNLXh4q7E9TDHolGtGSqU6zwgf3fIsLPpCf4Qgpy5AFTezsKmROzRrG-4Z1W2z89fj5BKrj9r4VEUjZWUcq9zpOOV7NmvrT9JFU33xpS5DegIjKmw=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwephLbo3-h45RYgb5Zc0Zq4e-1SlRxJeKVhIdNuUC4v8RY206y9dPrwSF2j1n7aHSYUwGGRNLebocKavbAUHA3-C_yuz5mn06Hq5SuXnPbDtR-c2MmI51ue-Oy_YhRCWnIhzS79e=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerpe5TeukUDiJoGu7p6ZrD29-N4wi9xkM3UQBFecYDR6bkAq2UDdCbOQoq_xtzROippHqWAogRIjWKBthxfLVc3z4evfvP6G0y5kRpuiwer2hQ30tYFtguyO5Q-2XWFO9oL7USD=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerIq5yogN_KHFnlObyuJ0yv3eRODNVl9R5eFsWQ2b9otnFcZbWILL3QgWf8i3HGZehFFXs-PcEIaj5BMNPcDv-abA5m-z-HSJ_IOxp65hTUj1-Ds6w99PiEepYjKyzYgaLSJdR2w=w600',
  'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoUGoNU40BsaQlcORoD3orYDGh2fd2xTMK45Z42ofRhFlJ0NVkKI-lu_i_EGf2SIHywO8savBzl4HhAU19k5WcXojjeSsS9c1vDnk3GHFkZb61Xm4j90oUAmR6kCG0Cv-6YOA8o=w600'
];

const MenuSection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="menu" className="py-24 bg-dark px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-white mb-4"
          >
            Explore Our Menu
          </motion.h2>
          <div className="h-1 w-24 bg-gold mx-auto" />
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {menuImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedImage(img)}
              className="relative group cursor-pointer overflow-hidden rounded-sm border border-gold/10"
            >
              <img
                src={img}
                alt={`Menu item ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-serif text-lg tracking-widest border-b border-white">View Detail</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
          >
            <button className="absolute top-10 right-10 text-white hover:text-gold transition-colors">
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage}
              alt="Menu Detail"
              className="max-w-full max-h-full object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MenuSection;
