"use client";

import { useRef } from "react";
import { useScroll, motion, useTransform, useInView } from "framer-motion";

export default function AboutReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });

  const text =
    "JoSi is more than just juice. It's an expression of nature's raw power, carefully extracted and refined to elevate your daily routine. We source only the most vibrant produce, pressing it cold to preserve every ounce of vitality. Step into a world where wellness meets luxury, and every drop tells a story of pure, unadulterated energy.";

  const words = text.split(" ");

  return (
    <section ref={containerRef} className="py-32 px-6 sm:px-12 md:py-48 bg-black text-white relative z-20">
      <div className="max-w-5xl mx-auto">
        <p className="text-3xl sm:text-5xl md:text-7xl font-medium tracking-tight leading-[1.1]">
          {words.map((word, i) => (
            <span key={i} className="inline-block mr-[0.25em] relative reveal-text mb-2 overflow-hidden">
              <motion.span 
                className="inline-block"
                initial={{ y: "100%", opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: i * 0.015 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
