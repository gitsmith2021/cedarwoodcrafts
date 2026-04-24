"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-dark border-t border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20">
        {/* Top Row */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-accent flex items-center justify-center">
                <span className="text-ink font-heading font-bold text-sm">C</span>
              </div>
              <span className="text-xl font-heading font-semibold tracking-[0.06em] text-cream">
                Cedar
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed font-body max-w-xs">
              Cedar Wooden Crafts transforms house to home with thoughtfully designed wooden creations—from frames to décor—made with care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 md:col-start-6">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-6">Navigate</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Collection", href: "#collection" },
                { label: "Why Us", href: "#why-us" },
                { label: "Founder", href: "#founder" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-cream transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-6">Legal</h4>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Return Policy"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted hover:text-cream transition-colors duration-300 font-body">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to top */}
          <div className="md:col-span-2 flex md:justify-end md:items-start">
            <button
              onClick={scrollToTop}
              className="group w-12 h-12 border border-border flex items-center justify-center text-muted hover:border-accent hover:text-accent transition-all duration-300"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-muted tracking-wide">
            &copy; {new Date().getFullYear()} Cedar Wooden Crafts. All rights reserved.
          </p>
          <p className="text-[12px] text-muted tracking-wide">
            Made with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
