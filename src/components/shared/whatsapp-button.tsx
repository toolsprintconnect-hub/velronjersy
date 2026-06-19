"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./whatsapp-icon";

type WhatsAppButtonProps = {
  size?: string;
  kit?: string;
  label?: string;
  className?: string;
};

export function WhatsAppButton({
  size,
  kit,
  label = "Order on WhatsApp",
  className
}: WhatsAppButtonProps) {
  return (
    <Link
      href={buildWhatsAppLink(size, kit)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(37,211,102,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
        className
      )}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95">
        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
      </span>
      {label}
    </Link>
  );
}

export function WhatsAppButtonAsButton({
  size,
  kit,
  label = "Order on WhatsApp",
  className
}: WhatsAppButtonProps) {
  return (
    <Button
      className={className}
      onClick={() => window.open(buildWhatsAppLink(size, kit), "_blank", "noopener,noreferrer")}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95">
        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
      </span>
      {label}
    </Button>
  );
}
