"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

import { photoReviews } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

export function PhotoReviews() {
  return (
    <section id="reviews" className="container mt-20">
      <SectionHeading
        eyebrow="Customer Photo Reviews"
        title="Real supporters. Real match-day approval."
        description="Social-proof style review cards that feel polished, human, and conversion-ready without relying on cluttered marketplace patterns."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {photoReviews.map((review, index) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="section-shell overflow-hidden p-3"
          >
            <Image
              src={review.src}
              alt={`${review.name} customer review`}
              width={480}
              height={560}
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />
            <div className="px-3 pb-3 pt-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-primary">{review.name}</h3>
                  <p className="text-sm text-secondary">{review.location}</p>
                </div>
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-secondary">"{review.quote}"</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
