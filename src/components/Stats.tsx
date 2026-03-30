"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="py-24 bg-black border-y border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">
          <div className="flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-light text-[#ff4d00]">
              {isInView ? <CountUp end={100} duration={2.5} suffix="%" /> : "0%"}
            </span>
            <span className="mt-4 text-sm tracking-widest uppercase text-white/50">Natural</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-light text-[#a8ff35]">
              {isInView ? <CountUp end={0} duration={2} suffix="" /> : "X"}
            </span>
            <span className="mt-4 text-sm tracking-widest uppercase text-white/50">Additives</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-light text-[#00e5ff]">
              {isInView ? <CountUp end={24} duration={2.5} suffix="H" /> : "0H"}
            </span>
            <span className="mt-4 text-sm tracking-widest uppercase text-white/50">Cold Pressed</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-light text-[#ff0055]">
              {isInView ? <CountUp end={5} duration={3} suffix="M+" /> : "0M+"}
            </span>
            <span className="mt-4 text-sm tracking-widest uppercase text-white/50">Bottles Sold</span>
          </div>
        </div>
      </div>
    </section>
  );
}
