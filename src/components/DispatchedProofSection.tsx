import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { VERIFIED_DISPATCHES } from "@/data/catalog";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";

export default function DispatchedProofSection() {
  return (
    <section
      id="dispatches"
      className="bg-beige text-forest py-16 sm:py-22 scroll-mt-16 border-y border-forest/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-forest/15">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-electric font-semibold">
              Real Client Orders
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              Orders We Printed &amp;{" "}
              <span className="italic font-normal text-electric">
                Delivered
              </span>
            </h2>
            <p className="text-sm text-forest/80 leading-relaxed">
              We send packing videos, courier tracking slips, and real product
              photos before shipping your parcel. Visit our Instagram (
              {BRAND.instagramHandle}) or YouTube ({BRAND.youtubeHandle}) to
              see more completed orders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-electric hover:bg-electric-hover text-white text-xs font-semibold transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Visit Instagram ({BRAND.instagramHandle})</span>
              <ExternalLink className="w-3 h-3 opacity-85" />
            </a>
            <a
              href={BRAND.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest hover:bg-forest-deep text-beige text-xs font-medium transition-colors"
            >
              <YouTubeIcon className="w-4 h-4 text-electric" />
              <span>YouTube {BRAND.youtubeHandle}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

        {/* Client Order Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-10">
          {VERIFIED_DISPATCHES.map((order) => (
            <article
              key={order.id}
              className="bg-forest text-beige rounded-lg border border-forest/20 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="relative sm:w-52 aspect-[4/3] sm:aspect-auto shrink-0 bg-forest-deep">
                <Image
                  src={order.image}
                  alt={order.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 210px"
                  className="object-cover"
                />
              </div>

              <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-electric font-semibold">
                    {order.city}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-beige leading-snug">
                    {order.clientName}
                  </h3>
                  <p className="text-xs font-medium text-beige/90">
                    {order.orderTitle}
                  </p>
                  <p className="text-xs text-beige/75 leading-relaxed pt-1">
                    {order.summary}
                  </p>
                </div>

                <blockquote className="pt-3 border-t border-beige/15 space-y-1">
                  <p className="text-xs italic text-beige/90 leading-relaxed">
                    &ldquo;{order.clientQuote}&rdquo;
                  </p>
                  <footer className="text-[11px] text-beige/70">
                    — {order.clientRole}
                  </footer>
                </blockquote>
              </div>
            </article>
          ))}
        </div>

        {/* Proof Request Row */}
        <div className="mt-10 pt-8 border-t border-forest/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-forest/80">
            Want to see real client WhatsApp messages or recent packing videos
            before placing your order?
          </p>
          <a
            href={getWhatsAppGeneralLink(
              "Hi Apoorva! Please share real client feedback and a recent packing video before I confirm my order."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-electric hover:bg-electric-hover text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Ask for Real Order Photos</span>
          </a>
        </div>
      </div>
    </section>
  );
}
