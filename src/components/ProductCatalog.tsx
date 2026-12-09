"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Package,
  Palette,
  X,
} from "lucide-react";
import {
  CATEGORY_EXPLORE_CARDS,
  CATEGORY_FILTERS,
  CategorySlug,
  PRODUCTS,
  ProductItem,
} from "@/data/catalog";
import {
  BRAND,
  getWhatsAppMoreDesignsLink,
  getWhatsAppProductLink,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const SWATCH_HEX: Record<string, string> = {
  Burgundy: "#6D2E3B",
  Tan: "#B88456",
  "Forest Green": "#1F3D2B",
  Espresso: "#3A2D28",
  Navy: "#1D3557",
  Grey: "#7C7D80",
  "Matte Black": "#1E1E1E",
  Beige: "#E8DCC4",
  Gold: "#D4A34C",
  "Warm Gold": "#D4A34C",
  Silver: "#C0C4C8",
  "Natural Wood": "#B58D63",
  "Warm White": "#F4EBD9",
  "Blush Pink": "#F4A5B8",
  Maroon: "#6E2632",
  Black: "#1B1B1B",
  White: "#F5F5F2",
  Yellow: "#F5C438",
  Natural: "#DFD3BE",
  Brown: "#6E4730",
  Red: "#B93232",
  "Clear Acrylic": "#E5E7EB",
  "Frosted White": "#F3F4F6",
  "Royal Purple": "#6B21A8",
  "Ice Blue": "#7DD3FC",
};

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>("all");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [activeImageByProduct, setActiveImageByProduct] = useState<
    Record<string, number>
  >({});
  const touchStartX = useRef<number | null>(null);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.categorySlug === activeCategory);

  const visibleProducts =
    activeCategory === "all" && !showAllProducts
      ? filteredProducts.slice(0, 9)
      : filteredProducts;

  const filteredExploreCards =
    activeCategory === "all"
      ? CATEGORY_EXPLORE_CARDS
      : CATEGORY_EXPLORE_CARDS.filter(
          (card) => card.categorySlug === activeCategory
        );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const stepSlide = (productId: string, total: number, delta: number) => {
    setActiveImageByProduct((prev) => {
      const current = prev[productId] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [productId]: next };
    });
  };

  const setSlide = (productId: string, index: number) => {
    setActiveImageByProduct((prev) => ({ ...prev, [productId]: index }));
  };

  return (
    <section
      id="collection"
      className="bg-forest text-beige py-12 sm:py-20 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-beige/20">
          <div className="max-w-xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-beige/75 font-semibold">
              Corporate &amp; Personal Gifts
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-beige">
              Custom Gift{" "}
              <span className="italic font-normal text-electric">
                Collection
              </span>
            </h2>
            <p className="text-sm text-beige/80 leading-relaxed">
              Browse corporate diaries, gift hampers, keychains, and team
              t-shirts. Want more colors? Tap{" "}
              <strong className="font-semibold text-beige">
                &ldquo;Share more designs like this&rdquo;
              </strong>{" "}
              on any product.
            </p>
          </div>
        </div>

        {/* Mobile-Friendly Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter gift categories"
          className="flex flex-wrap items-center gap-2 py-5 sm:py-7"
        >
          {CATEGORY_FILTERS.map((tab) => {
            const isActive = activeCategory === tab.slug;
            const count =
              tab.slug === "all"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.categorySlug === tab.slug).length;

            return (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.slug)}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-electric text-white"
                    : "bg-forest-deep text-beige/85 border border-beige/25 hover:border-electric hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-beige/10 text-beige/80"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {visibleProducts.map((product) => {
            const gallery = product.gallery ?? [product.image];
            const activeIdx = activeImageByProduct[product.id] ?? 0;
            const hasSlider = gallery.length > 1;

            return (
              <article
                key={product.id}
                className="flex flex-col bg-beige text-forest rounded-lg border border-beige/40 overflow-hidden hover:border-electric transition-colors"
              >
                {/* Image Slider Container */}
                <div
                  className="relative aspect-[4/3.2] w-full bg-forest-deep overflow-hidden group"
                  onTouchStart={(e) => {
                    if (!hasSlider) return;
                    touchStartX.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (!hasSlider || touchStartX.current === null) return;
                    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                    const diff = touchStartX.current - endX;
                    if (Math.abs(diff) > 35) {
                      stepSlide(product.id, gallery.length, diff > 0 ? 1 : -1);
                    }
                    touchStartX.current = null;
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="relative w-full h-full block text-left focus:outline-none overflow-hidden"
                    aria-label={`View details for ${product.name}`}
                  >
                    <div
                      className="flex w-full h-full transition-transform duration-300 ease-out"
                      style={{
                        transform: `translateX(-${activeIdx * 100}%)`,
                      }}
                    >
                      {gallery.map((imgSrc, idx) => (
                        <div
                          key={imgSrc}
                          className="relative w-full h-full shrink-0"
                        >
                          <Image
                            src={imgSrc}
                            alt={`${product.alt}${hasSlider ? ` (${idx + 1} of ${gallery.length})` : ""}`}
                            fill
                            loading="lazy"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </button>

                  {/* Slider Prev/Next Arrows & Bottom Dots */}
                  {hasSlider && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepSlide(product.id, gallery.length, -1);
                        }}
                        aria-label={`Previous photo for ${product.name}`}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest/80 hover:bg-forest text-beige flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity border border-beige/30"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepSlide(product.id, gallery.length, 1);
                        }}
                        aria-label={`Next photo for ${product.name}`}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest/80 hover:bg-forest text-beige flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity border border-beige/30"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <div
                        className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-forest/75 backdrop-blur-sm border border-beige/20"
                        role="tablist"
                        aria-label={`Select photo for ${product.name}`}
                      >
                        {gallery.map((imgSrc, idx) => {
                          const isCurrent = idx === activeIdx;
                          return (
                            <button
                              key={imgSrc}
                              type="button"
                              role="tab"
                              aria-selected={isCurrent}
                              aria-label={`Photo ${idx + 1} of ${gallery.length}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSlide(product.id, idx);
                              }}
                              className={`h-1.5 rounded-full transition-all ${
                                isCurrent
                                  ? "w-5 bg-electric"
                                  : "w-1.5 bg-beige/70 hover:bg-beige"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex-1 flex flex-col p-4 sm:p-5 space-y-2.5 sm:space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span className="uppercase tracking-[0.12em] text-electric font-semibold">
                      {product.category}
                    </span>
                    {product.clientProofTag && (
                      <span className="text-forest/75 font-medium">
                        {product.clientProofTag}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-forest leading-snug">
                    {product.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-forest/80 leading-relaxed">
                    {product.shortDescription}
                  </p>

                  <div className="pt-2 border-t border-forest/15 flex items-center justify-between text-xs text-forest/75">
                    <span>Ready in {product.turnaround}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-forest font-medium underline underline-offset-4 hover:text-electric transition-colors py-1"
                    >
                      View details
                    </button>
                  </div>

                  {/* WhatsApp Actions */}
                  <div className="pt-1 mt-auto space-y-2">
                    <a
                      href={getWhatsAppProductLink(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-electric hover:bg-electric-hover text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Inquire on WhatsApp</span>
                    </a>

                    <a
                      href={getWhatsAppMoreDesignsLink(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-forest/25 bg-beige-soft hover:bg-forest hover:text-beige text-forest text-xs font-medium transition-colors text-center"
                    >
                      <Palette className="w-3.5 h-3.5 text-electric shrink-0" />
                      <span>Share more designs like this</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          {/* More Colors & Designs Cards */}
          {filteredExploreCards.map((explore) => (
            <article
              key={explore.id}
              className="flex flex-col justify-between bg-beige text-forest rounded-lg border-2 border-electric p-5 sm:p-6 space-y-5"
            >
              <div className="space-y-3">
                <span className="inline-block text-[11px] uppercase tracking-[0.16em] text-electric font-semibold">
                  More Options Available
                </span>
                <h3 className="font-serif text-2xl font-semibold text-forest leading-snug">
                  {explore.title}
                </h3>
                <p className="text-sm text-forest/80 leading-relaxed">
                  {explore.subtitle}
                </p>

                <div className="pt-2">
                  <p className="text-[11px] uppercase tracking-wider text-forest/70 mb-2">
                    Popular Colors &amp; Styles
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {explore.sampleColors.map((colorName) => (
                      <span
                        key={colorName}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-beige-soft border border-forest/15 text-[11px] text-forest"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full border border-forest/25"
                          style={{
                            backgroundColor: SWATCH_HEX[colorName] ?? "#885CF6",
                          }}
                        />
                        {colorName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-forest/15 space-y-2">
                <a
                  href={getWhatsAppMoreDesignsLink(explore.whatsappSubject)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-electric hover:bg-electric-hover text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Share More Designs Like These</span>
                </a>
                <p className="text-[11px] text-center text-forest/70">
                  Photos &amp; color options sent by {BRAND.founder}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Toggle when viewing All Gifts */}
        {activeCategory === "all" && filteredProducts.length > 9 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllProducts((prev) => !prev)}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-beige hover:bg-beige-soft text-forest text-xs sm:text-sm font-semibold transition-colors"
            >
              {showAllProducts
                ? "Show Fewer Products"
                : `Show All ${filteredProducts.length} Products`}
            </button>
          </div>
        )}
      </div>

      {/* Mobile-Responsive Product Details Modal with Slider */}
      {selectedProduct && (() => {
        const modalGallery = selectedProduct.gallery ?? [selectedProduct.image];
        const modalIdx = activeImageByProduct[selectedProduct.id] ?? 0;
        const modalHasSlider = modalGallery.length > 1;

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-forest-deep/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="relative w-full max-w-3xl bg-beige text-forest rounded-lg overflow-hidden border border-electric shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close details"
                className="absolute top-3 right-3 z-20 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-forest text-beige hover:text-electric"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] bg-forest overflow-hidden">
                  <div
                    className="flex w-full h-full transition-transform duration-300 ease-out"
                    style={{
                      transform: `translateX(-${modalIdx * 100}%)`,
                    }}
                  >
                    {modalGallery.map((imgSrc, idx) => (
                      <div
                        key={imgSrc}
                        className="relative w-full h-full shrink-0"
                      >
                        <Image
                          src={imgSrc}
                          alt={`${selectedProduct.alt}${modalHasSlider ? ` (${idx + 1} of ${modalGallery.length})` : ""}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  {modalHasSlider && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          stepSlide(selectedProduct.id, modalGallery.length, -1)
                        }
                        aria-label="Previous photo"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest/85 text-beige flex items-center justify-center border border-beige/30"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          stepSlide(selectedProduct.id, modalGallery.length, 1)
                        }
                        aria-label="Next photo"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest/85 text-beige flex items-center justify-center border border-beige/30"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-forest/80 border border-beige/20">
                        {modalGallery.map((imgSrc, idx) => (
                          <button
                            key={imgSrc}
                            type="button"
                            aria-label={`Photo ${idx + 1}`}
                            onClick={() => setSlide(selectedProduct.id, idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === modalIdx
                                ? "w-5 bg-electric"
                                : "w-1.5 bg-beige/70"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-electric font-semibold">
                      {selectedProduct.category}
                    </p>
                    <h3
                      id="modal-product-title"
                      className="font-serif text-xl sm:text-2xl font-semibold text-forest leading-tight"
                    >
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm text-forest/80 leading-relaxed">
                      {selectedProduct.shortDescription}
                    </p>

                    <ul className="space-y-1.5 pt-2">
                      {selectedProduct.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs sm:text-sm text-forest"
                        >
                          <Check className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 p-3 rounded-lg bg-beige-soft border border-forest/15 text-xs space-y-1.5 text-forest/80">
                      <div className="flex items-center gap-2">
                        <Package className="w-3.5 h-3.5 text-electric shrink-0" />
                        <span>
                          <strong className="text-forest">Box Packing:</strong>{" "}
                          {selectedProduct.packaging}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-electric shrink-0" />
                        <span>
                          <strong className="text-forest">Ready Time:</strong>{" "}
                          {selectedProduct.turnaround}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={getWhatsAppProductLink(selectedProduct.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-electric hover:bg-electric-hover text-white text-sm font-semibold transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Inquire on WhatsApp</span>
                    </a>
                    <a
                      href={getWhatsAppMoreDesignsLink(selectedProduct.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-forest/25 bg-beige-soft hover:bg-forest hover:text-beige text-forest text-xs font-medium transition-colors"
                    >
                      <Palette className="w-3.5 h-3.5 text-electric" />
                      <span>Share more designs like this</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
