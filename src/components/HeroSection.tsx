import React from "react";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export default function HeroSection() {
  return (
    <section className="bg-forest text-beige pt-8 pb-12 sm:pt-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Intro Copy */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-beige/80 font-semibold">
              Corporate &amp; Event Gifting India • Run by {BRAND.founder}
            </p>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.1] text-beige">
              Corporate &amp; custom gifts,{" "}
              <span className="italic font-normal text-electric">
                shown to you
              </span>{" "}
              before we print.
            </h1>

            <p className="text-sm sm:text-base text-beige/85 leading-relaxed max-w-lg">
              {BRAND.name} is a trusted corporate gifting studio run by{" "}
              {BRAND.founder}, serving {BRAND.verifiedClientsCount} companies and
              event clients across India. Order custom office diaries, steel
              flask sets, employee welcome hampers, and branded polos directly
              on WhatsApp with free design previews.
            </p>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href={getWhatsAppGeneralLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-electric hover:bg-electric-hover text-white text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href="#collection"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-beige hover:bg-beige-soft text-forest text-sm font-semibold transition-colors"
              >
                <span>See All Gifts</span>
                <ArrowRight className="w-4 h-4 text-electric" />
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-beige/35 hover:border-electric text-beige text-sm font-medium transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-electric" />
                <span>Instagram</span>
              </a>
            </div>

            <div className="pt-4 border-t border-beige/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-beige/80">
              <a
                href={`tel:${BRAND.phoneNumeric}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-electric" />
                <span>Call: {BRAND.phoneDisplay}</span>
              </a>
              <span className="hidden sm:inline">•</span>
              <span>No online checkout — direct WhatsApp support</span>
              <span className="hidden sm:inline">•</span>
              <span>Pan-India delivery</span>
            </div>
          </div>

          {/* Real Product Photo Grid */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4">
            <figure className="col-span-7 space-y-1.5 sm:space-y-2">
              <div className="relative aspect-[4/4.4] w-full rounded-lg overflow-hidden border border-beige/30 bg-beige">
                <Image
                  src="/images/hamper-executive-appreciation.jpg"
                  alt="Corporate executive appreciation gift hamper with tumbler, diary, pen, candle, coffee, and chocolates"
                  fill
                  priority
                  sizes="(max-width: 1024px) 58vw, 32vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-[11px] text-beige/75 leading-snug">
                Corporate appreciation gift hampers
              </figcaption>
            </figure>

            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <figure className="space-y-1.5">
                <div className="relative aspect-[4/3.4] w-full rounded-lg overflow-hidden border border-beige/30 bg-beige">
                  <Image
                    src="/images/corporate-set-ca-venkatesh.jpg"
                    alt="Custom 3-in-1 corporate diary, steel bottle, and pen set made for CA Venkatesh and Co."
                    fill
                    priority
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-[11px] text-beige/75 leading-snug">
                  3-in-1 office welcome kits
                </figcaption>
              </figure>

              <figure className="space-y-1.5">
                <div className="relative aspect-[4/3.4] w-full rounded-lg overflow-hidden border border-beige/30 bg-beige">
                  <Image
                    src="/images/diary-fmg-closeup.jpg"
                    alt="Close-up of black magnetic corporate diary printed with FMG company logo"
                    fill
                    priority
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-[11px] text-beige/75 leading-snug">
                  Logo &amp; initial diaries
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
