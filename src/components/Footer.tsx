import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white pt-24 pb-12 px-6 sm:px-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          
          <div className="flex flex-col gap-6 lg:col-span-2">
            <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter uppercase text-[#ff4d00]">JoSi</h2>
            <p className="max-w-sm text-white/50">
              Premium cold-pressed juice. Crafted for performance, vitality, and pure taste.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm tracking-widest uppercase text-white/50 mb-4">Shop</h4>
            <Link href="#" className="hover:text-[#ff4d00] transition-colors">All Juices</Link>
            <Link href="#" className="hover:text-[#ff4d00] transition-colors">Cleanses</Link>
            <Link href="#" className="hover:text-[#ff4d00] transition-colors">Merch</Link>
            <Link href="#" className="hover:text-[#ff4d00] transition-colors">Gift Cards</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm tracking-widest uppercase text-white/50 mb-4">Socials</h4>
            <a href="#" className="flex items-center gap-1 hover:text-[#ff4d00] transition-colors group">
              Instagram <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-[#ff4d00] transition-colors group">
              Twitter <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-[#ff4d00] transition-colors group">
              TikTok <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} JoSi Brand. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
