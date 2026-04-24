"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: (target as HTMLElement).offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-dark">
      {/* Top bar label */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 h-20" />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
        {/* Left — Text */}
        <div className="flex flex-col justify-center px-5 md:px-10 lg:px-20 py-20 lg:py-0 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="inline-block text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-8 border border-accent px-4 py-2">
              Handcrafted Wooden Goods
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-[5.5rem] font-heading font-bold text-cream leading-[1.05] mb-6 text-balance"
          >
            Cedar<br />
            Wooden<br />
            Crafts
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-16 h-px bg-accent mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-2xl md:text-3xl font-heading italic text-accent mb-4"
          >
            Transforms house to home.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-base text-muted max-w-md mb-10 leading-relaxed font-body"
          >
            Crafted with care. Designed with purpose. Bring warmth, elegance, and meaning into every corner of your space.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => handleScroll("#collection")}
              className="px-8 py-4 bg-accent text-ink text-sm font-semibold tracking-[0.05em] uppercase hover:bg-chalk transition-colors duration-300"
            >
              Explore Collection
            </button>
            <button
              onClick={() => handleScroll("#contact")}
              className="px-8 py-4 border border-border text-cream text-sm font-semibold tracking-[0.05em] uppercase hover:border-accent hover:text-accent transition-all duration-300"
            >
              Get in Touch
            </button>
          </motion.div>
        </div>

        {/* Right — Hero Image */}
        <div className="relative order-1 lg:order-2 min-h-[42vh] sm:min-h-[50vh] lg:min-h-0 lg:h-auto border-b lg:border-b-0 lg:border-l border-border bg-dark-elevated overflow-hidden">
          <Image 
            src="/images/hero-image-cedar.png" 
            alt="Handcrafted cedar wood crafts" 
            fill 
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Stats strip */}
          <div className="absolute bottom-0 left-0 right-0 bg-zinc-950/90 border-t border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-3 divide-x divide-white/10">
              <div className="px-3 sm:px-4 py-4 sm:py-5 text-center">
                <p className="text-xl sm:text-2xl font-body font-bold text-accent">7+</p>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 tracking-[0.1em] uppercase mt-1">Years Exp.</p>
              </div>
              <div className="px-3 sm:px-4 py-4 sm:py-5 text-center">
                <p className="text-xl sm:text-2xl font-body font-bold text-accent">500+</p>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 tracking-[0.1em] uppercase mt-1">Pieces Made</p>
              </div>
              <div className="px-3 sm:px-4 py-4 sm:py-5 text-center">
                <p className="text-xl sm:text-2xl font-body font-bold text-accent">100%</p>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 tracking-[0.1em] uppercase mt-1">Handcrafted</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] text-muted tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={14} className="text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
