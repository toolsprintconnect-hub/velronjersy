"use client";

import { motion } from "framer-motion";
import { Droplets, Feather, Layers3, Medal, Shirt, Wind } from "lucide-react";

import { featureCards } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

const icons = [Feather, Wind, Layers3, Shirt, Medal, Droplets];

export function ProductFeatures() {
  return (
    <section className="container mt-20">
      <SectionHeading
        eyebrow="Product Features"
        title="Premium details made for every kind of fan"
        description="This jersey is built to perform as a style piece, a match-day essential, and a collector-ready drop in one clean package."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featureCards.map((feature, index) => {
          const Icon = icons[index];

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="section-shell p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-primary">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

