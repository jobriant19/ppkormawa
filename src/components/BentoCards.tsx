"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BentoCards() {
  return (
    <section className="px-6 py-24 sm:px-12 md:py-32 bg-black text-white relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h3 className="text-sm tracking-widest uppercase text-white/50 mb-4">Our Selection</h3>
          <h2 className="text-4xl sm:text-6xl font-light tracking-tight">Crafted for greatness.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="group relative overflow-hidden rounded-3xl bg-zinc-900 col-span-1 md:col-span-2 lg:col-span-1"
          >
            <div className="absolute inset-0 z-0">
              <Image 
                src="/bento_juice_1.png" 
                alt="Orange Juice" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60" 
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute bottom-0 left-0 p-8 z-20">
              <h4 className="text-2xl font-bold mb-2">Sunrise Citrus</h4>
              <p className="text-white/70 text-sm">Awaken your senses with pure vitamin C.</p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            className="group relative overflow-hidden rounded-3xl bg-zinc-900 col-span-1 lg:col-span-2"
          >
            <div className="absolute inset-0 z-0">
              <Image 
                src="/bento_juice_2.png" 
                alt="Green Detox" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60" 
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute bottom-0 left-0 p-8 z-20">
              <h4 className="text-3xl font-bold mb-2 text-[#a8ff35]">Vitality Green</h4>
              <p className="text-white/70 max-w-sm">A powerful blend of kale, spinach, green apple, and mint to reset your system.</p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="group relative overflow-hidden rounded-3xl bg-zinc-900 col-span-1 md:col-span-2 lg:col-span-3 h-[400px]"
          >
            <div className="absolute inset-0 z-0 flex items-center justify-end">
               <Image 
                src="/bento_juice_3.png" 
                alt="Berry Boost" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-50" 
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
            <div className="absolute inset-y-0 left-0 p-8 md:p-16 flex flex-col justify-center z-20 max-w-xl">
              <h4 className="text-4xl md:text-5xl font-bold mb-4 text-[#ff4d00]">Ruby Antioxidant</h4>
              <p className="text-xl text-white/70 mb-8">Pomegranate, Acai, and wild berries pressed to perfection for immunity defense.</p>
              <button className="self-start px-8 py-3 rounded-full border border-white hover:bg-white hover:text-black transition-colors">
                Discover the Collection
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
