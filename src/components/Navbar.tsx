"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#collection", label: "Collection" },
  { href: "#dispatches", label: "Client Work" },
  { href: "#process", label: "How It Works" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-forest/95 backdrop-blur-sm border-b border-beige/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo & Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-beige/40 shrink-0 bg-beige">
              <Image
                src="/images/logo.jpg"
                alt="Gifts of Love logo"
                fill
                priority
                sizes="44px"
                className="object-cover scale-[1.05]"
              />
            </div>
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-beige truncate">
              Gifts of <span className="italic text-electric font-normal">Love</span>
            </span>
          </Link>

          {/* Desktop 3-Link Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-beige/80 hover:text-beige transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden md:flex items-center">
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric hover:bg-electric-hover text-white text-xs font-semibold tracking-wide transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp {BRAND.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-beige hover:text-electric transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-forest-deep border-t border-beige/15 px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-beige hover:text-electric transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={getWhatsAppGeneralLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-electric hover:bg-electric-hover text-white text-sm font-semibold"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Chat with {BRAND.founder} ({BRAND.phoneDisplay})</span>
          </a>
        </div>
      )}
    </header>
  );
}
