"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import WoodMediaPlaceholder from "@/components/WoodMediaPlaceholder";

const paragraphs = [
  "We, Cedar Wooden Crafts, are dedicated to enhancing living spaces with beautifully designed wooden creations. We focus on transforming houses into warm, inviting homes through craftsmanship and attention to detail. We specialize in high-quality wooden products—especially elegant picture frames—each crafted from carefully selected wood for durability and lasting beauty.",
  "We blend traditional woodworking techniques with modern design. Our picture frames are made to preserve memories while complementing your interior décor. Customer satisfaction is at the heart of our mission: we prioritize quality, creativity, and reliability in every piece we deliver.",
  "We are known for unique designs that suit a variety of tastes. Our craftsmanship brings passion and precision to every creation. Customization options help us meet individual needs, adding a personal touch to every home we touch.",
  "Sustainability and responsible wood sourcing are part of who we are. Our products are not only decorative—they are meaningful additions to the spaces where life happens.",
  "Overall, Cedar Wooden Crafts stands as a trusted name in delivering satisfying, stylish wooden crafts you can be proud to display.",
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-dark border-t border-border">
      {/* Section Label */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-accent">01</span>
        <div className="h-px flex-1 min-w-[3rem] bg-border" />
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-muted">About the brand</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Image Column */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] max-h-[70vh] lg:max-h-none w-full mx-auto lg:mx-0 overflow-hidden border border-border">
            <WoodMediaPlaceholder variant="about" alt="About section — wood texture placeholder for your photography" />
          </div>
        </div>

        {/* Text Column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cream mb-8 sm:mb-10 leading-tight text-balance"
          >
            From our workshop<br />
            to your walls.
          </motion.h2>

          <div className="space-y-4 sm:space-y-5">
            {paragraphs.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="text-sm sm:text-[15px] text-muted leading-[1.75] sm:leading-[1.8] font-body"
              >
                {text}
              </motion.p>
            ))}
          </div>

          {/* Mini feature row */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 border-t border-border pt-6 sm:pt-8">
            {[
              { label: "Handmade", value: "100%" },
              { label: "Responsible sourcing", value: "Wood" },
              { label: "Made for you", value: "Custom" },
            ].map((item, i) => (
              <div key={i} className="text-center sm:text-left">
                <p className="text-lg sm:text-xl font-body font-bold text-accent">{item.value}</p>
                <p className="text-[10px] sm:text-[11px] text-muted tracking-[0.1em] uppercase mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
