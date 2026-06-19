"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  floatingBadges,
  heroHighlights,
  pricing,
  productImages,
  ratingValue,
  sizes
} from "@/data/store";
import { cn } from "@/lib/utils";

import { WhatsAppButton } from "../shared/whatsapp-button";

type HeroSectionProps = {
  selectedSize: string;
  selectedKit: "Home" | "Away";
  setSelectedSize: (size: string) => void;
  setSelectedKit: (kit: "Home" | "Away") => void;
};

type HeroShowcaseProps = {
  activeImage: (typeof productImages)[number];
  activeImages: typeof productImages;
  selectedKit: "Home" | "Away";
  setActiveImage: (image: (typeof productImages)[number]) => void;
  compact?: boolean;
};

function HeroShowcase({
  activeImage,
  activeImages,
  selectedKit,
  setActiveImage,
  compact = false
}: HeroShowcaseProps) {
  return (
    <div className="relative">
      <div className={cn("glass-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-5", compact && "p-3")}>
        <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-white/10 to-white/0" />
        <div className={cn("relative rounded-[1.6rem] bg-surface p-3", compact && "rounded-[1.35rem] p-2.5")}>
          <div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary backdrop-blur">
            {selectedKit} Kit
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.985, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.985, y: -12 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={820}
                height={980}
                priority
                className={cn(
                  "mx-auto aspect-[4/5] w-full rounded-[1.4rem] object-cover",
                  compact && "rounded-[1.15rem]"
                )}
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-4 left-4 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
            {activeImage.accent}
          </div>
        </div>
      </div>

      <div className={cn("mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5", compact && "mt-3 grid-cols-3 gap-2")}>
        {activeImages.map((image) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveImage(image)}
            className={cn(
              "glass-panel overflow-hidden rounded-2xl p-2 text-left transition-all duration-300",
              activeImage.id === image.id ? "scale-[1.02] border-accent/50" : "hover:-translate-y-0.5",
              compact && "rounded-[1.1rem] p-1.5"
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={160}
              height={160}
              className="aspect-square w-full rounded-xl object-cover"
            />
            <p className={cn("mt-2 text-xs font-semibold text-primary", compact && "mt-1.5 text-[11px]")}>
              {image.label}
            </p>
          </button>
        ))}
      </div>

      {!compact && (
        <>
          <div className="pointer-events-none absolute -left-3 top-14 hidden w-52 animate-float rounded-3xl border border-white/70 bg-white/72 p-4 shadow-glass backdrop-blur-xl lg:block">
            <p className="text-sm font-semibold text-primary">{floatingBadges[0].title}</p>
            <p className="mt-1 text-xs leading-5 text-secondary">{floatingBadges[0].description}</p>
          </div>
          <div className="pointer-events-none absolute -right-4 bottom-32 hidden w-56 animate-float rounded-3xl border border-white/70 bg-white/72 p-4 shadow-glass backdrop-blur-xl [animation-delay:1s] lg:block">
            <p className="text-sm font-semibold text-primary">{floatingBadges[1].title}</p>
            <p className="mt-1 text-xs leading-5 text-secondary">{floatingBadges[1].description}</p>
          </div>
          <div className="pointer-events-none absolute right-8 top-6 hidden w-48 animate-float rounded-3xl border border-white/70 bg-white/72 p-4 shadow-glass backdrop-blur-xl [animation-delay:2s] lg:block">
            <p className="text-sm font-semibold text-primary">{floatingBadges[2].title}</p>
            <p className="mt-1 text-xs leading-5 text-secondary">{floatingBadges[2].description}</p>
          </div>
        </>
      )}
    </div>
  );
}

export function HeroSection({
  selectedSize,
  selectedKit,
  setSelectedSize,
  setSelectedKit
}: HeroSectionProps) {
  const activeImages = useMemo(
    () => productImages.filter((image) => image.kit === selectedKit),
    [selectedKit]
  );
  const [activeImage, setActiveImage] = useState(productImages[0]);

  useEffect(() => {
    if (!activeImages.some((image) => image.id === activeImage.id)) {
      const nextImage =
        activeImages.find((image) => image.label === `${selectedKit} Kit`) ??
        activeImages[0];
      if (nextImage) {
        setActiveImage(nextImage);
      }
    }
  }, [activeImage.id, activeImages]);

  const handleKitChange = (kit: "Home" | "Away") => {
    setSelectedKit(kit);
    const nextImage =
      productImages.find((image) => image.kit === kit && image.label === `${kit} Kit`) ??
      productImages.find((image) => image.kit === kit) ??
      productImages[0];
    setActiveImage(nextImage);
  };

  return (
    <section id="home" className="container pt-10 sm:pt-14">
      <div className="section-shell bg-hero-radial px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <span className="inline-flex rounded-full border border-accent/30 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-secondary shadow-sm backdrop-blur">
              World Champions Inspired Collection
            </span>

            <h1 className="mt-6 max-w-xl text-balance text-4xl font-black tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Argentina {selectedKit} Jersey 2026
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary sm:text-lg">
              Designed for passionate supporters. Built with lightweight premium fabric
              and match-day comfort.
            </p>

            <div className="mt-8 lg:hidden">
              <HeroShowcase
                activeImage={activeImage}
                activeImages={activeImages}
                selectedKit={selectedKit}
                setActiveImage={setActiveImage}
                compact
              />
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                Select Kit
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:max-w-sm">
                {(["Home", "Away"] as const).map((kit) => (
                  <button
                    key={kit}
                    type="button"
                    onClick={() => handleKitChange(kit)}
                    className={cn(
                      "rounded-[1.35rem] border px-4 py-3 text-left transition-all duration-300",
                      selectedKit === kit
                        ? "border-accent bg-accent/15 shadow-md"
                        : "border-border bg-white/80 hover:border-accent/50"
                    )}
                  >
                    <span className="block text-sm font-bold text-primary">{kit} Kit</span>
                    <span className="mt-1 block text-xs text-secondary">
                      {kit === "Home" ? "Classic Argentina stripes" : "Away edition look"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-end gap-4">
              <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-soft">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#25D366]/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#16A34A]">
                    {pricing.discountLabel}
                  </span>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                    {pricing.offerLabel}
                  </span>
                </div>
                <p className="text-sm text-secondary line-through">{pricing.oldPrice}</p>
                <p className="text-3xl font-extrabold text-primary">{pricing.newPrice}</p>
                <p className="mt-2 text-xs font-medium text-secondary">
                  Premium match-day deal with fast WhatsApp ordering
                </p>
              </div>
              <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-soft">
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-2 text-sm font-semibold text-primary">{ratingValue} / 5 fan rating</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                Select Size
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300",
                      selectedSize === size
                        ? "border-accent bg-accent/15 text-primary shadow-md"
                        : "border-border bg-white/80 text-secondary hover:border-accent/50 hover:text-primary"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                size={selectedSize}
                kit={selectedKit}
                className="h-12 justify-center px-6 text-base"
              />
              <Link
                href="#size-guide"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-12 w-full px-6 sm:w-auto"
                })}
              >
                View Size Guide
              </Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {heroHighlights.map((item) => (
                <div
                  key={item}
                  className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-primary"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10 text-success">
                    <Check className="h-4 w-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-secondary">
              <ShieldCheck className="h-4 w-4 text-success" />
              Direct WhatsApp confirmation, COD support, and trusted delivery updates.
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <HeroShowcase
              activeImage={activeImage}
              activeImages={activeImages}
              selectedKit={selectedKit}
              setActiveImage={setActiveImage}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
