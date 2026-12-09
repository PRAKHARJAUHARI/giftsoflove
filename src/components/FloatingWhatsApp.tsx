import React from "react";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
      <a
        href={getWhatsAppGeneralLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${BRAND.founder} at ${BRAND.phoneDisplay}`}
        className="inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-electric hover:bg-electric-hover text-white shadow-xl border border-beige/30 transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span className="text-xs font-semibold tracking-wide">
          Chat with {BRAND.founder}
        </span>
      </a>
    </div>
  );
}
