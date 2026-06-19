"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

import { comparisonPoints } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

export function WhyChooseUs() {
  return (
    <section className="container mt-20">
      <div className="section-shell p-6 sm:p-8 lg:p-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A direct-to-supporter experience that feels premium"
          description="The goal is simple: make WhatsApp ordering feel as polished and trustworthy as the best modern DTC brands."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary px-6 py-7 text-white"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">
                  Velron Store
                </p>
                <h3 className="mt-2 text-2xl font-extrabold">Why buy from us</h3>
              </div>
              <ArrowRight className="h-7 w-7 text-accent" />
            </div>
            <div className="mt-8 space-y-4">
              {comparisonPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl bg-white/10 px-4 py-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <p className="text-sm leading-6 text-white/90">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-[1.75rem] border border-border bg-surface px-6 py-7"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
              Generic Sellers
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-primary">What we intentionally avoid</h3>
            <div className="mt-8 space-y-4">
              {[
                "Overcrowded product pages with low-trust design",
                "Checkout friction before support or size help",
                "Unclear delivery expectations",
                "No direct human ordering confirmation",
                "No polished mobile-first experience"
              ].map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-4 shadow-soft">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <p className="text-sm leading-6 text-secondary">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
