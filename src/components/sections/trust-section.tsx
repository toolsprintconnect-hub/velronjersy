"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Globe2, ShieldCheck, WalletCards } from "lucide-react";

import { trustPoints } from "@/data/store";

const icons = [BadgeCheck, WalletCards, Globe2, ShieldCheck];

export function TrustSection() {
  return (
    <section className="container mt-6 sm:mt-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {trustPoints.map((point, index) => {
          const Icon = icons[index];

          return (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="section-shell p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-primary">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{point.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

