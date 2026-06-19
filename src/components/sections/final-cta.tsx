"use client";

import { motion } from "framer-motion";
import { MapPinned, PhoneCall } from "lucide-react";

import { WhatsAppButton } from "../shared/whatsapp-button";

type FinalCtaProps = {
  selectedSize: string;
  selectedKit: string;
};

export function FinalCta({ selectedSize, selectedKit }: FinalCtaProps) {
  return (
    <section id="contact" className="container mb-28 mt-20 md:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="section-shell overflow-hidden bg-primary px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-12 lg:py-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,193,255,0.34),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.14),transparent_30%)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">
              Final Call
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready To Wear Argentina Colors?
            </h2>
            <p className="mt-4 text-base leading-7 text-white/80 sm:text-lg">
              Tap through to WhatsApp, send your size and delivery details, and our team
              will guide the order from confirmation to dispatch.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <MapPinned className="h-4 w-4 text-accent" />
                All India Shipping
              </span>
              <span className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-accent" />
                WhatsApp-first support
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <WhatsAppButton
              size={selectedSize}
              kit={selectedKit}
              label="Order On WhatsApp"
              className="h-12 justify-center bg-white px-6 text-primary hover:bg-white/90"
            />
            <p className="text-sm text-white/70">
              Selected: {selectedKit} kit, size {selectedSize}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
