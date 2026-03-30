"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative flex items-center justify-center min-h-screen py-32 overflow-hidden bg-black z-20">
      
      {/* Animated Background Blob */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          borderRadius: ["20%", "50%", "20%"]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute w-[600px] h-[600px] bg-[#ff4d00]/20 blur-[100px] -z-10 mix-blend-screen"
      />
      
      <div className="relative z-10 p-6 text-center text-white max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-6xl font-bold tracking-tighter uppercase sm:text-8xl md:text-9xl mb-8">
          Ready to <br /> Resurge?
        </h2>
        
        <p className="max-w-xl mx-auto mb-12 text-xl text-white/70">
          Join the movement and elevate your daily wellness with JoSi. 
          Use code <span className="text-white font-bold">VITALITY</span> for 15% off your first cold-pressed box.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative overflow-hidden rounded-full bg-white px-12 py-6 text-2xl font-bold uppercase text-black transition-colors"
        >
          <span className="relative z-10 transition-colors group-hover:text-white">Build Your Box</span>
          <div className="absolute inset-0 z-0 h-full w-full translate-y-full bg-[#ff4d00] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
        </motion.button>
      </div>
    </section>
  );
}
