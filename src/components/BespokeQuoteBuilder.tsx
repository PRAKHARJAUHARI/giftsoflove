"use client";

import React, { useState } from "react";
import { Phone } from "lucide-react";
import { BRAND, getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const CATEGORIES = [
  "Diaries, Flasks & Office Sets (Show more colors & designs)",
  "Corporate, Festive & Men's Gift Hampers",
  "MDF Cutouts, Dream Catcher Stands, Acrylic & Resin",
  "Custom LED Neon Signs, Shop Logos & Event Backdrops",
  "Keychains, Wallets, Passport & Eyewear Covers",
  "Wedding, Couple Rings & Personal Name Gifts",
  "Office Polos, Boutique Pouches & Kids Gifts",
  "Custom Printing Work or Mixed Gift Box",
];

const QUANTITIES = [
  "Single / Sample Piece",
  "10 – 25 Pieces",
  "25 – 50 Pieces",
  "50 – 200 Pieces",
  "200+ Bulk Corporate Order",
];

export default function BespokeQuoteBuilder() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [quantity, setQuantity] = useState(QUANTITIES[2]);
  const [organization, setOrganization] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  const composedMessage = [
    `Hi ${BRAND.founder} / ${BRAND.name}! Please share prices, more design photos, and a logo preview:`,
    `• Product Type: ${category}`,
    `• Estimated Quantity: ${quantity}`,
    organization.trim() ? `• Company / Event Name: ${organization.trim()}` : null,
    city.trim() ? `• City: ${city.trim()}` : null,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = getWhatsAppGeneralLink(composedMessage);

  return (
    <section
      id="quote"
      className="bg-beige text-forest py-12 sm:py-20 scroll-mt-16 border-t border-forest/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-electric font-semibold">
              Corporate &amp; Bulk Price Request
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest leading-tight">
              Need Prices or{" "}
              <span className="italic font-normal text-electric">
                More Diary Colors?
              </span>
            </h2>
            <p className="text-sm text-forest/80 leading-relaxed">
              Send your details directly to {BRAND.founder} on WhatsApp. We will
              reply with more color photos, bulk corporate prices, and a free
              logo preview—with no pressure to pay online.
            </p>

            <div className="pt-1">
              <a
                href={`tel:${BRAND.phoneNumeric}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-electric transition-colors"
              >
                <Phone className="w-4 h-4 text-electric" />
                <span>Direct Phone: {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-forest text-beige rounded-lg border border-forest/20 p-5 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-category"
                    className="block text-xs font-medium text-beige mb-1.5"
                  >
                    Product Type
                  </label>
                  <select
                    id="quote-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg bg-forest-deep border border-beige/25 px-3.5 py-2.5 text-base sm:text-sm text-beige focus:border-electric focus:outline-none"
                  >
                    {CATEGORIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="block text-xs font-medium text-beige mb-1.5"
                  >
                    Estimated Quantity
                  </label>
                  <select
                    id="quote-quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-lg bg-forest-deep border border-beige/25 px-3.5 py-2.5 text-base sm:text-sm text-beige focus:border-electric focus:outline-none"
                  >
                    {QUANTITIES.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-city"
                    className="block text-xs font-medium text-beige mb-1.5"
                  >
                    Delivery City
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., New Delhi / Mumbai"
                    className="w-full rounded-lg bg-forest-deep border border-beige/25 px-3.5 py-2.5 text-base sm:text-sm text-beige placeholder:text-beige/45 focus:border-electric focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-org"
                    className="block text-xs font-medium text-beige mb-1.5"
                  >
                    Company or Event Name (Optional)
                  </label>
                  <input
                    id="quote-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Office Annual Meet / Employee Welcome Kit"
                    className="w-full rounded-lg bg-forest-deep border border-beige/25 px-3.5 py-2.5 text-base sm:text-sm text-beige placeholder:text-beige/45 focus:border-electric focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-medium text-beige mb-1.5"
                  >
                    Color Choice or Other Notes (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Looking for tan or burgundy diaries with gold logo print..."
                    className="w-full rounded-lg bg-forest-deep border border-beige/25 px-3.5 py-2.5 text-base sm:text-sm text-beige placeholder:text-beige/45 focus:border-electric focus:outline-none resize-none"
                  />
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-electric hover:bg-electric-hover text-white text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Details to Apoorva on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
