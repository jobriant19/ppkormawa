"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, motion, useTransform } from "framer-motion";

const FRAME_COUNT = 240;

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        loadedImages[i - 1] = img;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
        }
      };
    }
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas resolution
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const render = (progress: number) => {
      let frameIndex = Math.floor(progress * (FRAME_COUNT - 1));
      if (frameIndex < 0) frameIndex = 0;
      if (frameIndex >= FRAME_COUNT) frameIndex = FRAME_COUNT - 1;

      const img = images[frameIndex];
      if (!img) return;

      // Cover drawing logic
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = canvas.width / 2 - (img.width / 2) * scale;
      const y = canvas.height / 2 - (img.height / 2) * scale;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Initial render
    render(0);

    // Subscribe to scroll changes
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Use requestAnimationFrame for smoother rendering
      requestAnimationFrame(() => render(latest));
    });

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(scrollYProgress.get());
    };
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [images, scrollYProgress]);

  // Opacity Transforms for Text Overlays
  const op0 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const op30 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const op60 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const op90 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
        
        {/* Text Overlay 0% */}
        <motion.div
          style={{ opacity: op0 }}
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10"
        >
          <h1 className="text-5xl font-bold tracking-tighter uppercase sm:text-7xl md:text-9xl text-white mix-blend-difference drop-shadow-2xl">
            Pure Vitality
          </h1>
          <p className="mt-4 text-xl tracking-widest uppercase md:text-2xl text-white/80">
            Squeezed from the earth.
          </p>
        </motion.div>

        {/* Text Overlay 30% */}
        <motion.div
          style={{ opacity: op30 }}
          className="absolute inset-0 flex flex-col justify-center p-6 sm:p-12 md:p-24 z-10 items-start"
        >
          <h2 className="max-w-xl text-4xl font-light tracking-tight sm:text-6xl text-white mix-blend-difference">
            100% natural. <br />
            <span className="font-bold">Zero artificial colors.</span>
          </h2>
        </motion.div>

        {/* Text Overlay 60% */}
        <motion.div
          style={{ opacity: op60 }}
          className="absolute inset-0 flex flex-col justify-center p-6 sm:p-12 md:p-24 z-10 items-end text-right"
        >
          <h2 className="max-w-xl text-4xl font-light tracking-tight sm:text-6xl text-white mix-blend-difference">
            Taste the spectrum. <br />
            <span className="italic">Feel the energy.</span>
          </h2>
        </motion.div>

        {/* Text Overlay 90% */}
        <motion.div
          style={{ opacity: op90 }}
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10"
        >
          <h2 className="text-5xl font-bold tracking-tighter uppercase sm:text-7xl text-white mix-blend-difference mb-8">
            Experience JoSi
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 text-xl font-bold text-black uppercase transition-colors bg-white rounded-full hover:bg-[#ff4d00]"
          >
            Shop Now
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
