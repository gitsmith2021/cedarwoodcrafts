"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import WoodMediaPlaceholder from "@/components/WoodMediaPlaceholder";
import { Quote } from "lucide-react";

const bioParagraphs = [
  "Ms. Grace Christy Sugaya is a passionate entrepreneur committed to creating meaningful value for society by inspiring and nurturing young minds. With over seven years of experience across diverse industries on a global scale, she has developed a strong ability to foster balance and harmony among the younger generation, helping them grow both emotionally and economically.",
  "While successfully managing her family responsibilities, she leads Cedar Wooden Crafts with dedication and vision. She believes in creating opportunities that contribute to shaping a better future.",
];

export default function FounderSection() {
  return (
    <SectionWrapper id="founder" className="bg-dark-card border-t border-border">
      {/* Section Label */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-accent">04</span>
        <div className="h-px flex-1 min-w-[3rem] bg-border" />
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-muted">About the founder</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 lg:gap-x-8">
        {/* Image */}
        <div className="lg:col-span-4">
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden border border-border max-h-[65vh] lg:max-h-none">
            <WoodMediaPlaceholder
              variant="founder"
              alt="Founder portrait placeholder — add your official photo to public/ when ready"
            />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 lg:col-start-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-cream mb-2 text-balance">
              Ms. Grace Christy Sugaya
            </h2>
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-accent mb-8 sm:mb-10">
              Founder, Cedar Wooden Crafts
            </p>
          </motion.div>

          <div className="space-y-4 sm:space-y-5 mb-10 sm:mb-12">
            {bioParagraphs.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 + i * 0.1 }}
                className="text-sm sm:text-[15px] text-muted leading-[1.75] sm:leading-[1.8] font-body"
              >
                {text}
              </motion.p>
            ))}
          </div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="border-l-2 border-accent pl-6 sm:pl-8 py-3 sm:py-4"
          >
            <Quote size={20} className="text-accent mb-3 sm:mb-4" />
            <p className="text-base sm:text-lg md:text-xl font-heading italic text-cream leading-relaxed">
              &ldquo;Strength is not defined by physical ability alone, but is rooted in mental resilience and emotional balance.&rdquo;
            </p>
            <p className="text-[12px] sm:text-[13px] text-muted mt-4 not-italic font-body">— Grace Christy Sugaya</p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
