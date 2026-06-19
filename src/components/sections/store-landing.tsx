"use client";

import { HeroSection } from "@/components/hero/hero-section";
import { SiteNavbar } from "@/components/navbar/site-navbar";
import { ProductFeatures } from "@/components/product/product-features";
import { ProductGallery } from "@/components/product/product-gallery";
import { VideoReviews } from "@/components/reviews/video-reviews";
import { DeliverySection } from "@/components/sections/delivery-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import { ProductVideoSection } from "@/components/sections/product-video-section";
import { TrustSection } from "@/components/sections/trust-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { MobileOrderBar } from "@/components/shared/mobile-order-bar";
import { useSelectedSize } from "@/hooks/use-selected-size";
import { useState } from "react";

export function StoreLanding() {
  const { selectedSize, setSelectedSize } = useSelectedSize();
  const [selectedKit, setSelectedKit] = useState<"Home" | "Away">("Home");

  return (
    <>
      <SiteNavbar />
      <main className="pb-10">
        <HeroSection
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedKit={selectedKit}
          setSelectedKit={setSelectedKit}
        />
        <TrustSection />
        <ProductGallery />
        <ProductFeatures />
        <ProductVideoSection />
        <VideoReviews />
        <WhyChooseUs />
        <DeliverySection />
        <FaqSection />
        <FinalCta selectedSize={selectedSize} selectedKit={selectedKit} />
      </main>
      <MobileOrderBar selectedSize={selectedSize} selectedKit={selectedKit} />
    </>
  );
}
