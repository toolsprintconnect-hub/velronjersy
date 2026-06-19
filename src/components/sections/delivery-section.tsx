"use client";

import { motion } from "framer-motion";
import { BadgeIndianRupee, PackageCheck, RefreshCcw, Truck } from "lucide-react";

import { deliveryDetails, quickTerms, sizeGuide } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

const icons = [PackageCheck, Truck, BadgeIndianRupee, RefreshCcw];

export function DeliverySection() {
  return (
    <section className="container mt-20" id="size-guide">
      <SectionHeading
        eyebrow="Delivery Information"
        title="Clarity builds trust before the WhatsApp conversation begins"
        description="We keep the order flow simple, transparent, and support-led so customers know exactly what to expect."
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {deliveryDetails.map((detail, index) => {
          const Icon = icons[index];

          return (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="section-shell p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-primary">{detail.title}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{detail.body}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="section-shell mt-6 overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
              Size Guide
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-primary">Find your best jersey fit</h3>
          </div>
          <p className="max-w-xl text-sm leading-6 text-secondary">
            Chest and length are shown in inches. If you prefer a more relaxed fit, size up
            and confirm with us on WhatsApp before dispatch.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/90">
          <div className="grid grid-cols-3 gap-2 border-b border-border px-4 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-secondary sm:px-6">
            <span>Size</span>
            <span>Chest</span>
            <span>Length</span>
          </div>
          {sizeGuide.map((item) => (
            <div
              key={item.size}
              className="grid grid-cols-3 gap-2 px-4 py-4 text-sm text-primary odd:bg-surface/70 sm:px-6"
            >
              <span className="font-bold">{item.size}</span>
              <span>{item.chest} in</span>
              <span>{item.length} in</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section-shell mt-6 p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
              Quick Terms
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-primary">Short and clear order notes</h3>
          </div>
          <p className="max-w-xl text-sm leading-6 text-secondary">
            These small notes help keep support smooth and avoid confusion after order confirmation.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {quickTerms.map((term) => (
            <div
              key={term}
              className="rounded-[1.5rem] border border-white/70 bg-white/85 px-4 py-4 text-sm leading-6 text-secondary shadow-soft"
            >
              {term}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
