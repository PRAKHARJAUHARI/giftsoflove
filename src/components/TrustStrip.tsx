import React from "react";
import { BRAND } from "@/lib/whatsapp";

const GUARANTEES = [
  {
    label: "100+ Happy Clients",
    detail: "Offices, colleges & family events",
  },
  {
    label: "Free Design Preview",
    detail: "See your logo on the gift before printing",
  },
  {
    label: "Packing Video & Tracking",
    detail: "Box photos and courier link on WhatsApp",
  },
  {
    label: `Talk Directly to ${BRAND.founder}`,
    detail: `Call or WhatsApp at ${BRAND.phoneDisplay}`,
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Why Clients Trust Us"
      className="bg-beige text-forest border-y border-forest/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {GUARANTEES.map((item) => (
            <div
              key={item.label}
              className="pl-3.5 border-l-2 border-electric space-y-0.5"
            >
              <p className="font-serif text-lg font-semibold text-forest">
                {item.label}
              </p>
              <p className="text-xs text-forest/75">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
