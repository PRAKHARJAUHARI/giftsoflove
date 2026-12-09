import React from "react";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-beige border-t border-beige/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-beige/15">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-beige/40 shrink-0 bg-beige">
                <Image
                  src="/images/logo.jpg"
                  alt="Gifts of Love — Gifts That Inspire Joy & Connection"
                  fill
                  loading="lazy"
                  sizes="56px"
                  className="object-cover scale-[1.05]"
                />
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl font-semibold">
                  Gifts of <span className="italic text-electric font-normal">Love</span>
                </p>
                <p className="text-xs text-beige/70">
                  Gifts That Inspire Joy &amp; Connection
                </p>
              </div>
            </div>
            <p className="text-sm text-beige/75 leading-relaxed max-w-md">
              Corporate and custom gifting studio in India run by {BRAND.founder}.
              Trusted by {BRAND.verifiedClientsCount} customers with free design
              previews before printing and pan-India delivery tracking.
            </p>
          </div>

          <div className="md:col-span-6 md:text-right space-y-2.5 text-sm">
            <div className="flex md:justify-end">
              <a
                href={getWhatsAppGeneralLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-beige hover:text-electric transition-colors font-medium"
              >
                <WhatsAppIcon className="w-4 h-4 text-electric shrink-0" />
                <span>WhatsApp {BRAND.founder}: {BRAND.phoneDisplay}</span>
              </a>
            </div>
            <div className="flex md:justify-end">
              <a
                href={`tel:${BRAND.phoneNumeric}`}
                className="inline-flex items-center gap-2 text-beige/75 hover:text-beige transition-colors"
              >
                <Phone className="w-4 h-4 text-electric shrink-0" />
                <span>Call: {BRAND.phoneDisplay}</span>
              </a>
            </div>
            <div className="flex md:justify-end">
              <p className="inline-flex items-center gap-2 text-beige/75">
                <MapPin className="w-4 h-4 text-electric shrink-0" />
                <span>{BRAND.location}</span>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap md:justify-end gap-4">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-beige/80 hover:text-electric transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-electric" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-beige/80 hover:text-electric transition-colors"
              >
                <YouTubeIcon className="w-3.5 h-3.5 text-electric" />
                <span>{BRAND.youtubeHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-beige/70">
          <p>
            &copy; {currentYear} {BRAND.name} • Run by {BRAND.founder}
          </p>
          <p>Corporate &amp; Event Gifting • Direct WhatsApp Ordering</p>
        </div>
      </div>
    </footer>
  );
}
