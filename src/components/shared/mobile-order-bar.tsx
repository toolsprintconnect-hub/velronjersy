"use client";

import { Sparkles } from "lucide-react";

import { pricing } from "@/data/store";

import { WhatsAppButton } from "./whatsapp-button";

type MobileOrderBarProps = {
  selectedSize: string;
  selectedKit: string;
};

export function MobileOrderBar({ selectedSize, selectedKit }: MobileOrderBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/60 bg-white/92 px-4 py-3 shadow-[0_-18px_40px_rgba(17,24,39,0.12)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Argentina Jersey
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-primary">{pricing.newPrice}</span>
            <span className="text-xs text-secondary line-through">{pricing.oldPrice}</span>
          </div>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
            {pricing.discountLabel} • {pricing.offerLabel}
          </p>
          <p className="text-xs text-secondary">
            {selectedKit} kit, size {selectedSize}
          </p>
        </div>
        <WhatsAppButton
          size={selectedSize}
          kit={selectedKit}
          className="h-11 shrink-0 px-4 text-sm shadow-none"
          label="WhatsApp Order"
        />
      </div>
    </div>
  );
}
