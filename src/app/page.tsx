import SequenceScroll from "@/components/SequenceScroll";
import AboutReveal from "@/components/AboutReveal";
import BentoCards from "@/components/BentoCards";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      {/* 
        The hero component is sticky and takes up 400vh for scroll duration.
        The wrapper for subsequent sections has negative margin to overlap the hero once it finishes scrolling.
      */}
      <SequenceScroll />

      <div className="-mt-[100vh]">
        <AboutReveal />
        <BentoCards />
        <Stats />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
