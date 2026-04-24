"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import WoodMediaPlaceholder, { type WoodPlaceholderVariant } from "@/components/WoodMediaPlaceholder";
import { ArrowUpRight } from "lucide-react";

const categories: {
  title: string;
  description: string;
  variant: WoodPlaceholderVariant;
  span: string;
  aspect: string;
}[] = [
  {
    title: "Picture frames",
    description: "Preserve memories with elegant wooden frames",
    variant: "frames",
    span: "md:col-span-2 md:row-span-2",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Office utilities",
    description: "Thoughtful wooden pieces for a calm workspace",
    variant: "office",
    span: "md:col-span-1",
    aspect: "aspect-square",
  },
  {
    title: "Jewel boxes",
    description: "Protect and display what matters most",
    variant: "jewel",
    span: "md:col-span-1",
    aspect: "aspect-square",
  },
  {
    title: "Kitchen utilities",
    description: "Natural wood where daily life unfolds",
    variant: "kitchen",
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Home decors",
    description: "Warm accents for every room",
    variant: "decor",
    span: "md:col-span-2",
    aspect: "aspect-[16/9]",
  },
];

export default function CollectionSection() {
  return (
    <SectionWrapper id="collection" className="bg-dark-card border-t border-border">
      {/* Section Label */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-accent">02</span>
        <div className="h-px flex-1 min-w-[3rem] bg-border" />
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-muted">Product categories</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cream leading-tight max-w-xl text-balance">
          Crafted for<br />everyday living.
        </h2>
        <p className="text-muted text-sm sm:text-[15px] font-body max-w-sm leading-relaxed">
          Explore our range of handcrafted wooden products—from frames to décor—designed to bring warmth and character into your home.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`group relative overflow-hidden cursor-pointer border border-border hover:border-accent transition-colors duration-500 ${cat.span}`}
          >
            <div className={`relative w-full ${cat.aspect} min-h-[200px] overflow-hidden`}>
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <WoodMediaPlaceholder
                  variant={cat.variant}
                  alt={`${cat.title} — wood texture placeholder for your photography`}
                />
              </div>
            </div>

            {/* Label bar — high-contrast strip over imagery */}
            <div className="absolute bottom-0 left-0 right-0 bg-zinc-950/88 border-t border-white/10 px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between gap-3 backdrop-blur-sm">
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-white tracking-[0.05em] uppercase truncate">
                  {cat.title}
                </h3>
                <p className="text-[11px] sm:text-[12px] text-zinc-400 mt-0.5 line-clamp-2">{cat.description}</p>
              </div>
              <div className="w-8 h-8 shrink-0 border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:text-accent text-zinc-400 transition-all duration-300">
                <ArrowUpRight size={14} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
