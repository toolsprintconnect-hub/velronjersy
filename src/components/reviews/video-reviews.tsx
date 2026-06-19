"use client";

import { motion } from "framer-motion";
import { PlayCircle, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { videoReviews } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

function VideoReviewCard({
  name,
  caption,
  highlight,
  src,
  poster
}: {
  name: string;
  caption: string;
  highlight: string;
  src: string;
  poster: string;
}) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-white">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-slate-950">
        {videoFailed ? (
          <Image
            src={poster}
            alt={`${name} video review poster`}
            width={540}
            height={960}
            className="aspect-[9/16] w-full object-cover"
          />
        ) : (
          <video
            className="aspect-[9/16] w-full object-cover"
            playsInline
            preload="none"
            controls
            poster={poster}
            onError={() => setVideoFailed(true)}
          >
            <source src={src} type="video/mp4" />
          </video>
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 p-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 flex-1 rounded-full bg-white/80" />
            <span className="h-1.5 flex-1 rounded-full bg-white/35" />
            <span className="h-1.5 flex-1 rounded-full bg-white/35" />
          </div>
        </div>
      </div>

      <div className="px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/12 text-[#25D366]">
              <PlayCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-primary">{name}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-secondary">{caption}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[#F59E0B]">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-4 w-4 fill-current" />
            ))}
          </div>
        </div>

        <p className="mt-3 text-sm leading-6 text-secondary">{highlight}</p>
      </div>
    </div>
  );
}

export function VideoReviews() {
  return (
    <section id="reviews" className="container mt-20">
      <SectionHeading
        eyebrow="Customer Video Reviews"
        title="Real video reviews from supporters"
        description="Only video reviews are shown here, and each review note now appears cleanly below the video for a more polished mobile experience."
      />

      <div className="mt-10 grid gap-4 md:flex md:snap-x md:overflow-x-auto md:pb-2 md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden">
        {videoReviews.map((review, index) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
            className="section-shell p-3 md:min-w-[280px] md:flex-1 md:snap-start md:sm:min-w-[320px]"
          >
            <VideoReviewCard
              name={review.name}
              caption={review.caption}
              highlight={review.highlight}
              src={review.src}
              poster={review.poster}
            />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
