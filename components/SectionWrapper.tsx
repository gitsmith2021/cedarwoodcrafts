"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
  narrow?: boolean;
}

export default function SectionWrapper({ children, id, className = "", narrow = false }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 md:py-32 lg:py-36 px-4 sm:px-6 md:px-10 lg:px-20 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={narrow ? "max-w-5xl mx-auto" : "max-w-7xl mx-auto"}
      >
        {children}
      </motion.div>
    </section>
  );
}
