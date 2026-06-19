"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { productImages } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

export function ProductGallery() {
  return (
    <section className="container mt-20">
      <SectionHeading
        eyebrow="Product Showcase"
        title="Built to feel elevated from every angle"
        description="From front profile to crest detail, every frame highlights a clean premium finish designed for passionate football supporters."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {productImages.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="group section-shell overflow-hidden p-3"
          >
            <div className="overflow-hidden rounded-[1.5rem] bg-surface">
              <Image
                src={image.src}
                alt={image.alt}
                width={760}
                height={920}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-3 pb-2 pt-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                  {image.label}
                </p>
                <p className="mt-1 text-base font-bold text-primary">{image.accent}</p>
              </div>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-primary">
                Swipe Ready
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
