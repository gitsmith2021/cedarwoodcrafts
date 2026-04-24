"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import { Mail, MessageCircle, ArrowRight, Check } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({ name: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let isValid = true;
    const newErrors = { name: "", phone: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/[\s\-()]/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: "", phone: "", message: "" });
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    }
  };

  const inputClasses = (error: string) =>
    `w-full bg-transparent border-b ${
      error ? "border-error" : "border-border"
    } py-4 text-cream placeholder-muted/50 text-sm font-body focus:outline-none focus:border-accent transition-colors duration-300`;

  return (
    <SectionWrapper id="contact" className="bg-dark border-t border-border">
      {/* Section Label */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-accent">05</span>
        <div className="h-px flex-1 min-w-[3rem] bg-border" />
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-muted">Contact</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24">
        {/* Left — Heading + Contact Cards */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cream leading-tight mb-6 text-balance">
            Let&apos;s bring your<br />ideas to life.
          </h2>
          <p className="text-muted text-[15px] font-body leading-relaxed mb-12 max-w-md">
            Reach out to us for custom orders, inquiries, or just to say hello. We&apos;d love to hear from you.
          </p>

          <div className="space-y-4">
            {/* WhatsApp */}
            <a
              href="#"
              className="group flex items-center gap-5 p-5 border border-border hover:border-accent transition-colors duration-300"
            >
              <div className="w-12 h-12 border border-border flex items-center justify-center text-accent group-hover:border-accent transition-colors duration-300">
                <MessageCircle size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-cream tracking-wide">WhatsApp</p>
                <p className="text-[13px] text-muted">+1 (555) 123-4567</p>
              </div>
              <ArrowRight size={16} className="text-muted group-hover:text-accent transition-colors duration-300" />
            </a>

            {/* Email */}
            <a
              href="mailto:hello@cedarwoodcrafts.com"
              className="group flex items-center gap-5 p-5 border border-border hover:border-accent transition-colors duration-300"
            >
              <div className="w-12 h-12 border border-border flex items-center justify-center text-accent group-hover:border-accent transition-colors duration-300">
                <Mail size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-cream tracking-wide">Email</p>
                <p className="text-[13px] text-muted">hello@cedarwoodcrafts.com</p>
              </div>
              <ArrowRight size={16} className="text-muted group-hover:text-accent transition-colors duration-300" />
            </a>
          </div>
        </div>

        {/* Right — Form */}
        <div className="border border-border p-8 md:p-10">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-16"
            >
              <div className="w-16 h-16 border-2 border-accent flex items-center justify-center mb-6">
                <Check size={28} className="text-accent" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cream mb-2">Message Sent</h3>
              <p className="text-sm text-muted">Thank you for reaching out. We will get back to you soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <h3 className="text-xl font-heading font-semibold text-cream mb-6">Send us a message</h3>

              <div>
                <input
                  type="text"
                  id="contact-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClasses(errors.name)}
                  placeholder="Your Name"
                />
                {errors.name && <p className="text-error text-[11px] mt-2">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="tel"
                  id="contact-phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClasses(errors.phone)}
                  placeholder="Phone Number"
                />
                {errors.phone && <p className="text-error text-[11px] mt-2">{errors.phone}</p>}
              </div>

              <div>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClasses(errors.message)} resize-none`}
                  placeholder="How can we help you?"
                />
                {errors.message && <p className="text-error text-[11px] mt-2">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full bg-accent text-ink py-4 text-sm font-semibold tracking-[0.1em] uppercase flex items-center justify-center gap-2 hover:bg-chalk transition-colors duration-300 disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <ArrowRight size={16} />}
              </button>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
