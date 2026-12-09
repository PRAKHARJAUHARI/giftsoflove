"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, X, ZoomIn } from "lucide-react";
import {
  CLIENT_SCREENSHOTS,
  ClientScreenshot,
  PAYMENT_PROOFS,
  VERIFIED_DISPATCHES,
} from "@/data/catalog";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";

export default function DispatchedProofSection() {
  const [activeShot, setActiveShot] = useState<ClientScreenshot | null>(null);
  const [showAllShots, setShowAllShots] = useState(false);
  const [showAllOrders, setShowAllOrders] = useState(false);

  const visibleShots = showAllShots
    ? CLIENT_SCREENSHOTS
    : CLIENT_SCREENSHOTS.slice(0, 4);
  const visibleOrders = showAllOrders
    ? VERIFIED_DISPATCHES
    : VERIFIED_DISPATCHES.slice(0, 4);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveShot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="dispatches"
      className="bg-beige text-forest py-12 sm:py-20 scroll-mt-16 border-y border-forest/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-forest/15">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-electric font-semibold">
              Corporate &amp; Client Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              Orders We Printed &amp;{" "}
              <span className="italic font-normal text-electric">
                Delivered
              </span>
            </h2>
            <p className="text-sm text-forest/80 leading-relaxed">
              Real WhatsApp screenshots, Instagram stories, and completed orders
              from our clients. Tap any screenshot to read it full size.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-electric hover:bg-electric-hover text-white text-xs font-semibold transition-colors"
            >
              <InstagramIcon className="w-4 h-4 shrink-0" />
              <span>Visit Instagram ({BRAND.instagramHandle})</span>
              <ExternalLink className="w-3 h-3 opacity-85" />
            </a>
            <a
              href={BRAND.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest hover:bg-forest-deep text-beige text-xs font-medium transition-colors"
            >
              <YouTubeIcon className="w-4 h-4 text-electric shrink-0" />
              <span>YouTube {BRAND.youtubeHandle}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

        {/* Featured Real Client Testimony: Indian Desire */}
        <div className="mt-8 sm:mt-10 bg-forest text-beige rounded-lg border border-forest/20 p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="relative aspect-[9/16] max-w-[230px] sm:max-w-[260px] mx-auto rounded-lg overflow-hidden border border-beige/30 bg-forest-deep shadow-lg">
                <Image
                  src="/images/testimonial-indian-desire-whatsapp.jpg"
                  alt="Real WhatsApp message screenshot from Indian Desire restaurant manager praising Gifts of Love custom t-shirts"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 230px, 260px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.18em] text-electric font-semibold">
                  Featured Client Testimony • Indian Desire
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-beige">
                  Custom Team Polo T-Shirts &amp; Event Cards
                </h3>
                <blockquote className="text-sm sm:text-base italic text-beige/90 leading-relaxed pt-2 border-l-2 border-electric pl-4">
                  &ldquo;Thank you, Team Giftsoflove, for making our customised
                  restaurant T-shirts! We absolutely loved the quality,
                  comfortable fabric, perfect fitting and beautiful logo
                  printing. The T-shirts look amazing and give our restaurant
                  team a smart and professional identity. Highly
                  recommended!&rdquo;
                </blockquote>
                <p className="text-xs text-beige/75 pl-4">
                  — Indian Cuisine Manager, Indian Desire
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-beige/25 bg-forest-deep">
                  <Image
                    src="/images/polo-indian-desire-team.jpg"
                    alt="Indian Desire staff wearing maroon custom printed collar polo t-shirts"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-beige/25 bg-forest-deep">
                  <Image
                    src="/images/cards-indian-desire-event.jpg"
                    alt="Indian Desire team holding custom printed event greeting cards"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-beige/25 bg-forest-deep">
                  <Image
                    src="/images/client-indian-desire-family.jpg"
                    alt="Happy guest and Indian Desire team member wearing custom branded polo shirt"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real WhatsApp & Instagram Story Review Screenshots Grid */}
        <div className="mt-10 sm:mt-12 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-electric font-semibold">
                Verified Client Screenshots
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mt-1">
                More Real Client Feedback
              </h3>
            </div>
            <p className="text-xs text-forest/75">
              Tap any screenshot to zoom in
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleShots.map((shot) => (
              <article
                key={shot.id}
                className="bg-forest text-beige rounded-lg border border-forest/20 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveShot(shot)}
                  className="relative aspect-[9/14] w-full bg-forest-deep overflow-hidden group text-left focus:outline-none"
                  aria-label={`Zoom client review screenshot from ${shot.clientName}`}
                >
                  <Image
                    src={shot.image}
                    alt={shot.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest/90 border border-beige/30 text-[11px] font-medium text-beige">
                    <ZoomIn className="w-3 h-3 text-electric" />
                    Zoom
                  </span>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-beige">
                      {shot.clientName}
                    </p>
                    <p className="text-[11px] text-electric font-medium">
                      {shot.orderItem}
                    </p>
                  </div>
                  <p className="text-xs italic text-beige/85 leading-relaxed line-clamp-3">
                    &ldquo;{shot.quote}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>

          {CLIENT_SCREENSHOTS.length > 4 && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowAllShots((prev) => !prev)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-forest hover:bg-forest-deep text-beige text-xs font-semibold transition-colors"
              >
                {showAllShots
                  ? "Show Fewer Reviews"
                  : `See All ${CLIENT_SCREENSHOTS.length} Client Reviews`}
              </button>
            </div>
          )}
        </div>

        {/* Verified Bulk & Corporate Orders Grid */}
        <div className="pt-10 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric font-semibold">
              Bulk &amp; Corporate Dispatches
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mt-1">
              Recent Bulk Orders Ready for Delivery
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {visibleOrders.map((order) => (
            <article
              key={order.id}
              className="bg-forest text-beige rounded-lg border border-forest/20 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="relative sm:w-48 md:w-52 aspect-[4/3] sm:aspect-auto shrink-0 bg-forest-deep">
                <Image
                  src={order.image}
                  alt={order.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 210px"
                  className="object-cover"
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-4">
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

          {VERIFIED_DISPATCHES.length > 4 && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowAllOrders((prev) => !prev)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-forest hover:bg-forest-deep text-beige text-xs font-semibold transition-colors"
              >
                {showAllOrders
                  ? "Show Fewer Bulk Orders"
                  : `See All ${VERIFIED_DISPATCHES.length} Bulk & Corporate Orders`}
              </button>
            </div>
          )}
        </div>

        {/* Understated 4-Card Payment & Booking Proof Strip */}
        <div className="mt-10 pt-8 border-t border-forest/15 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-electric font-semibold">
                Safe &amp; Transparent Bookings
              </p>
              <h3 className="font-serif text-2xl font-semibold text-forest mt-1">
                Verified Order Payments &amp; Design Confirmations
              </h3>
            </div>
            <p className="text-xs text-forest/75">
              Tap any receipt to view
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PAYMENT_PROOFS.map((proof) => (
              <button
                key={proof.id}
                type="button"
                onClick={() => setActiveShot(proof)}
                className="bg-forest text-beige rounded-lg border border-forest/20 overflow-hidden text-left group focus:outline-none hover:border-electric transition-colors flex flex-col"
                aria-label={`View payment confirmation: ${proof.clientName}`}
              >
                <div className="relative aspect-[4/5] w-full bg-forest-deep overflow-hidden">
                  <Image
                    src={proof.image}
                    alt={proof.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-forest/90 border border-beige/30 text-[10px] font-medium text-beige">
                    <ZoomIn className="w-3 h-3 text-electric" />
                    View
                  </span>
                </div>
                <div className="p-3 space-y-0.5">
                  <p className="text-xs font-semibold text-beige truncate">
                    {proof.clientName}
                  </p>
                  <p className="text-[11px] text-electric truncate">
                    {proof.orderItem}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Proof Request Row */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-forest/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-forest/80">
            Want to see more client WhatsApp reviews or packing videos before
            placing your corporate order?
          </p>
          <a
            href={getWhatsAppGeneralLink(
              "Hi Apoorva! Please share more client feedback and a recent packing video before I confirm my order."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-electric hover:bg-electric-hover text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Ask for Real Order Photos</span>
          </a>
        </div>
      </div>

      {/* Tap-to-Zoom Screenshot Modal */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Client review screenshot from ${activeShot.clientName}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-forest-deep/85 backdrop-blur-sm"
          onClick={() => setActiveShot(null)}
        >
          <div
            className="relative w-full max-w-md bg-forest text-beige rounded-lg overflow-hidden border border-electric shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveShot(null)}
              aria-label="Close review"
              className="absolute top-3 right-3 z-10 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-forest-deep text-beige border border-beige/30 hover:text-electric"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full aspect-[9/15] max-h-[72vh] bg-forest-deep">
              <Image
                src={activeShot.image}
                alt={activeShot.alt}
                fill
                sizes="(max-width: 640px) 95vw, 448px"
                className="object-contain"
              />
            </div>

            <div className="p-4 border-t border-beige/15 space-y-1">
              <p className="text-sm font-semibold text-beige">
                {activeShot.clientName}
              </p>
              <p className="text-xs text-electric">{activeShot.orderItem}</p>
              <p className="text-xs italic text-beige/85 pt-1">
                &ldquo;{activeShot.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
