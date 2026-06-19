"use client";

import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { productVideo, productVideoFeatures } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";

export function ProductVideoSection() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="container mt-20">
      <div className="section-shell overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading
              eyebrow="Product Video"
              title="A premium showcase designed for fast mobile trust"
              description="This section is styled like an autoplay showroom reel, helping Meta Ads traffic understand the fit, material, and overall finish in seconds."
            />

            <div className="mt-8 space-y-3">
              {productVideoFeatures.map((feature) => (
                <div
                  key={feature}
                  className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-primary"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-success" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] bg-primary p-3"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-transparent to-transparent" />
            <div className="absolute left-0 top-0 h-full w-24 bg-white/10 blur-3xl" />
            <div className="absolute inset-y-0 left-0 w-24 -translate-x-full bg-gradient-to-r from-white/0 via-white/25 to-white/0 opacity-70 animate-shine" />
            <div className="relative rounded-[1.6rem] border border-white/10 bg-slate-950/90 p-3">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                  Autoplay muted showcase
                </span>
                <div className="flex gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[1.35rem]">
                {videoFailed ? (
                  <Image
                    src={productVideo.poster}
                    alt="Argentina jersey showcase detail"
                    width={760}
                    height={920}
                    className="aspect-[4/5] w-full object-cover opacity-95"
                  />
                ) : (
                  <video
                    className="aspect-[4/5] w-full object-cover opacity-95"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={productVideo.poster}
                    onError={() => setVideoFailed(true)}
                  >
                    <source src={productVideo.src} type="video/mp4" />
                  </video>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-5">
                  <div className="flex items-center gap-3 text-white">
                    <PlayCircle className="h-10 w-10 text-accent" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                        Product reel
                      </p>
                      <p className="text-lg font-bold">Fabric, fit, and crest focus</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
