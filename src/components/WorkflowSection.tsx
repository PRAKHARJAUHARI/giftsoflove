import React from "react";
import { BRAND } from "@/lib/whatsapp";

const STEPS = [
  {
    step: "01",
    title: "Message on WhatsApp",
    description: `Send a message to ${BRAND.founder} at ${BRAND.phoneDisplay} with the gift you like, quantity, and your logo.`,
  },
  {
    step: "02",
    title: "Check Free Design Preview",
    description:
      "We share a digital image showing how your logo will look. Printing starts only after you say yes.",
  },
  {
    step: "03",
    title: "Printing & Photo Check",
    description:
      "Once your gifts are ready, we send clear photos and a video from our studio table.",
  },
  {
    step: "04",
    title: "Safe Packing & Tracking",
    description:
      "You receive box-packing photos and your courier tracking link directly on WhatsApp.",
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="process"
      className="bg-forest text-beige py-16 sm:py-22 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-2 mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-beige/75 font-semibold">
            How It Works
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-beige">
            Four Easy Steps,{" "}
            <span className="italic font-normal text-electric">
              No Confusion
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="pt-4 border-t-2 border-electric space-y-2.5"
            >
              <span className="font-serif text-2xl italic text-electric font-semibold">
                {item.step}
              </span>
              <h3 className="font-serif text-xl font-semibold text-beige">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-beige/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
