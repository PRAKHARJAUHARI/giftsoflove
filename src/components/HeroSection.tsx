import React from "react";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export default function HeroSection() {
  return (
    <section className="bg-forest text-beige pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Intro Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-beige/80 font-semibold">
              Custom Office &amp; Event Gifts • Run by {BRAND.founder}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08] text-beige">
              Custom office &amp; event gifts,{" "}
              <span className="italic font-normal text-electric">
                shown to you
              </span>{" "}
              before we print.
            </h1>

            <p className="text-base text-beige/85 leading-relaxed max-w-lg">
              {BRAND.name} is a trusted custom gifting studio run personally by{" "}
              {BRAND.founder}, serving {BRAND.verifiedClientsCount} happy clients
              across India. Message us on WhatsApp, check your free design
              preview before printing, and get packing videos with delivery
              tracking.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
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
                <span>See All Products</span>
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

            <div className="pt-4 border-t border-beige/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-beige/80">
              <a
                href={`tel:${BRAND.phoneNumeric}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-electric" />
                <span>Direct Call: {BRAND.phoneDisplay}</span>
              </a>
              <span>•</span>
              <span>No online checkout — order on WhatsApp</span>
              <span>•</span>
              <span>100+ happy clients</span>
            </div>
          </div>

          {/* Photo Grid */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <figure className="col-span-7 space-y-2">
              <div className="relative aspect-[4/4.4] w-full rounded-lg overflow-hidden border border-beige/30 bg-beige">
                <Image
                  src="/images/flask-mug-combo-lic.jpg"
                  alt="Custom steel flask and two mugs gift boxes made for LIC"
                  fill
                  priority
                  sizes="(max-width: 1024px) 60vw, 32vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-[11px] text-beige/75">
                Flask &amp; two-mug gift boxes made for LIC India
              </figcaption>
            </figure>

            <div className="col-span-5 flex flex-col gap-4">
              <figure className="space-y-1.5">
                <div className="relative aspect-[4/3.4] w-full rounded-lg overflow-hidden border border-beige/30 bg-beige">
                  <Image
                    src="/images/diary-blue-leather-strap.jpg"
                    alt="Blue and grey magnetic diary and matching pen gift box"
                    fill
                    priority
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-[11px] text-beige/75">
                  Office diary &amp; pen gift sets
                </figcaption>
              </figure>

              <figure className="space-y-1.5">
                <div className="relative aspect-[4/3.4] w-full rounded-lg overflow-hidden border border-beige/30 bg-beige">
                  <Image
                    src="/images/custom-neon-monogram.jpg"
                    alt="Custom two-color LED neon name sign for events"
                    fill
                    priority
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-[11px] text-beige/75">
                  Custom event LED neon signs
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
