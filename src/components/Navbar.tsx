"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Our Story", href: "#about" },
  { title: "Flavors", href: "#flavors" },
  { title: "Testimonials", href: "#testimonials" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-6 mix-blend-difference sm:px-12">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-white uppercase sm:text-3xl">
          JoSi
        </Link>
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center w-12 h-12 text-white transition-transform rounded-full hover:scale-105"
        >
          <Menu strokeWidth={1.5} size={32} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
            animate={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
            exit={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between p-6 bg-[#ff4d00] text-black sm:p-12"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-2xl font-bold tracking-tighter uppercase sm:text-3xl">JoSi</span>
              <button
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-12 h-12 transition-transform bg-black rounded-full text-[#ff4d00] hover:scale-105"
              >
                <X strokeWidth={1.5} size={32} />
              </button>
            </div>

            <div className="flex flex-col mt-12 gap-y-4 sm:gap-y-6">
              {navLinks.map((link, i) => (
                <div key={link.title} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{
                      duration: 0.6,
                      ease: [0.76, 0, 0.24, 1],
                      delay: i * 0.1,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-5xl font-medium tracking-tighter uppercase transition-colors sm:text-7xl md:text-9xl hover:text-white"
                    >
                      {link.title}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-12 mt-auto border-t border-black/20 sm:flex-row sm:justify-between sm:items-end">
              <div className="flex gap-6 uppercase">
                <a href="#" className="hover-underline">Instagram</a>
                <a href="#" className="hover-underline">Twitter</a>
                <a href="#" className="hover-underline">LinkedIn</a>
              </div>
              <div className="text-sm">
                email@josibrand.com <br />
                +1 234 567 890
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
