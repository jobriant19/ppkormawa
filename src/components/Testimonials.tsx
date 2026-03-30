"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "The vibrancy of JoSi's flavors is completely unmatched. It's an essential part of my morning routine.",
    author: "Elena R.",
    role: "Wellness Coach"
  },
  {
    quote: "A premium juice that actually delivers on its promises. No artificial aftertaste, just pure, clean energy.",
    author: "David L.",
    role: "Creative Director"
  },
  {
    quote: "I've tried every cold-pressed juice on the market. JoSi stands entirely in a league of its own.",
    author: "Sophie M.",
    role: "Fitness Enthusiast"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-black text-white relative z-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-sm tracking-widest uppercase text-[#ff4d00] mb-16">The Verdict</h3>
        <div className="relative h-[300px] md:h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="absolute w-full"
            >
              <h4 className="text-2xl md:text-4xl font-light tracking-tight leading-relaxed mb-8">
                "{testimonials[current].quote}"
              </h4>
              <p className="font-bold tracking-wider uppercase text-sm">
                {testimonials[current].author} <span className="text-white/50">/ {testimonials[current].role}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 w-12 rounded-full transition-colors duration-500 ${
                i === current ? "bg-white" : "bg-white/20"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
