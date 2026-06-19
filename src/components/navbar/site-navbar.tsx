"use client";

import { motion } from "framer-motion";
import { Menu, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Reviews", href: "#reviews" },
  { label: "Size Guide", href: "#size-guide" },
  { label: "Contact", href: "#contact" }
];

export function SiteNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 px-4 pt-4"
    >
      <div className="container">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
          <Link href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm">
              <Image src="/logo/crest.svg" alt="Velron Store logo" width={34} height={34} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-secondary">VELRON</p>
              <p className="text-base font-extrabold text-primary">Store</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-secondary transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="rounded-full bg-success/10 px-3 py-2 text-xs font-semibold text-success">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                Trusted WhatsApp Ordering
              </span>
            </div>
            <WhatsAppButton />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((current) => !current)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <div
          className={cn(
            "glass-panel mt-3 overflow-hidden rounded-[1.75rem] transition-all duration-300 lg:hidden",
            isOpen ? "max-h-96 p-4 opacity-100" : "max-h-0 p-0 opacity-0"
          )}
        >
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-2xl px-3 py-3 text-sm font-medium text-primary hover:bg-white/70"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4">
            <WhatsAppButton className="w-full justify-center" />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
