"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import { Hammer, Settings2, Leaf, Heart } from "lucide-react";
import { ReactNode } from "react";

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
  number: string;
}

const features: Feature[] = [
  {
    icon: <Hammer size={24} />,
    title: "Craftsmanship & quality",
    description:
      "Traditional woodworking meets contemporary design—so every frame and décor piece feels refined, durable, and made to last.",
    number: "01",
  },
  {
    icon: <Settings2 size={24} />,
    title: "Creativity & customization",
    description:
      "Distinctive designs for varied tastes, with options to tailor details so your piece feels personal—not generic.",
    number: "02",
  },
  {
    icon: <Leaf size={24} />,
    title: "Responsible sourcing",
    description:
      "We care how materials are chosen—sustainability and responsible wood sourcing are part of how we build trust, not just products.",
    number: "03",
  },
  {
    icon: <Heart size={24} />,
    title: "Reliability & satisfaction",
    description:
      "Customer satisfaction sits at the center of our mission: dependable delivery, thoughtful service, and pieces that feel meaningful in your home.",
    number: "04",
  },
];

export default function WhyUsSection() {
  return (
    <SectionWrapper id="why-us" className="bg-dark border-t border-border">
      {/* Section Label */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-accent">03</span>
        <div className="h-px flex-1 min-w-[3rem] bg-border" />
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-muted">Why choose us</span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cream leading-tight max-w-2xl mb-12 sm:mb-16 text-balance">
        What makes us different.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`group p-6 sm:p-8 md:p-10 flex flex-col gap-5 sm:gap-6 transition-colors duration-500 hover:bg-dark-elevated ${
              i < 2 ? "border-b border-border" : ""
            } ${i % 2 === 0 ? "md:border-r border-border" : ""}`}
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 border border-border flex items-center justify-center text-accent group-hover:border-accent transition-colors duration-300">
                {feature.icon}
              </div>
              <span className="text-[11px] text-muted tracking-[0.2em] font-mono">{feature.number}</span>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold text-cream mb-3">{feature.title}</h3>
              <p className="text-sm text-muted leading-relaxed font-body">{feature.description}</p>
            </div>

            <div className="w-8 h-px bg-border group-hover:bg-accent group-hover:w-12 transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
