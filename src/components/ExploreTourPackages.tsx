"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  MapPin,
  MessageCircle,
  ArrowRight,
  Maximize2,
  X,
  Tag,
  Compass,
} from "lucide-react";
import {
  PROMOTIONAL_PACKAGES,
  PACKAGE_CATEGORIES,
  PromotionalPackage,
  PackageCategory,
} from "@/lib/promotionalPackages";
import { getPackageWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/gtag";

export default function ExploreTourPackages() {
  const [activeCategory, setActiveCategory] = useState<"All" | PackageCategory>("All");
  const [lightboxPkg, setLightboxPkg] = useState<PromotionalPackage | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxPkg && !dialog.open) {
      dialog.showModal();
    } else if (!lightboxPkg && dialog.open) {
      dialog.close();
    }
  }, [lightboxPkg]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        setLightboxPkg(null);
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const filteredPackages =
    activeCategory === "All"
      ? PROMOTIONAL_PACKAGES
      : PROMOTIONAL_PACKAGES.filter((p) => p.category === activeCategory);

  return (
    <section
      id="packages"
      className="py-20 sm:py-24 bg-gradient-to-b from-[#f4f8fc] via-white to-[#f4f8fc] text-slate-900 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b2239] text-[#facc15] text-xs font-extrabold uppercase tracking-[0.2em] mb-3 shadow-xs">
            <Compass className="w-3.5 h-3.5" />
            <span>Holiday &amp; Travel Collection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0b2239] tracking-tight">
            Explore Our Tour Packages
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Discover beautiful destinations, unforgettable experiences and exciting holiday packages
            with SaiShree Tours.
          </p>

          {/* Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 mt-8"
            role="group"
            aria-label="Filter tour packages by category"
          >
            {PACKAGE_CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? PROMOTIONAL_PACKAGES.length
                  : PROMOTIONAL_PACKAGES.filter((p) => p.category === cat).length;
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 min-h-[40px] rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0b2239] text-[#facc15] shadow-md"
                      : "bg-white text-slate-700 hover:bg-sky-50 border border-slate-200"
                  }`}
                >
                  {cat === "All" ? `All Packages (${count})` : `${cat} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 3-Column Desktop / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.slug}
              className="group bg-white rounded-3xl border border-slate-200/90 hover:border-[#0284c7] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Poster Destination Image with Click-to-Zoom Lightbox */}
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLightboxPkg(pkg)}
                    className="block w-full h-full text-left cursor-zoom-in focus-visible:outline-none"
                    aria-label={`Open full-screen preview for ${pkg.title}`}
                  >
                    <Image
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      width={pkg.imageWidth}
                      height={pkg.imageHeight}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#0b2239]/90 text-[#facc15] backdrop-blur-xs shadow-sm">
                      {pkg.category}
                    </span>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-3 right-3 pointer-events-none">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#0b2239] shadow-sm">
                      <Clock className="w-3 h-3 text-[#0284c7]" />
                      {pkg.duration}
                    </span>
                  </div>

                  {/* Lightbox Zoom Hint */}
                  <button
                    type="button"
                    onClick={() => setLightboxPkg(pkg)}
                    aria-label={`Enlarge ${pkg.shortTitle} image`}
                    className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#0b2239]/80 hover:bg-[#0b2239] text-white flex items-center justify-center backdrop-blur-xs shadow-md transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Searchable HTML Package Details */}
                <div className="p-5 sm:p-6 space-y-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0b2239] group-hover:text-[#0284c7] transition-colors leading-snug">
                      {pkg.title}
                    </h3>
                    {pkg.route && (
                      <p className="text-[11px] font-semibold text-[#0369a1] mt-1 flex items-start gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0284c7]" />
                        <span>{pkg.route}</span>
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {pkg.overview}
                  </p>

                  {/* Key Destinations / Highlights */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {pkg.destinationsCovered.slice(0, 5).map((spot) => (
                      <span
                        key={spot}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-sky-50 text-[#0b2239] border border-sky-100"
                      >
                        {spot}
                      </span>
                    ))}
                    {pkg.destinationsCovered.length > 5 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-600">
                        +{pkg.destinationsCovered.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Confirmed Pricing or Contact for Price */}
                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[#eab308] shrink-0" />
                      <span
                        className={`text-xs font-extrabold ${
                          pkg.hasConfirmedPrice ? "text-[#0b2239]" : "text-slate-600"
                        }`}
                      >
                        {pkg.priceDisplay}
                      </span>
                    </div>
                    {pkg.perPersonPrice && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-900">
                        {pkg.perPersonPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 space-y-2.5">
                <a
                  href={getPackageWhatsAppUrl(pkg.shortTitle, pkg.duration)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`promo_pkg_${pkg.slug}`)}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-extrabold text-white bg-[#25D366] hover:bg-[#1fb958] shadow-xs transition-all active:scale-98"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <Link
                  href={`/packages/${pkg.slug}`}
                  className="w-full min-h-[42px] flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold text-[#0b2239] bg-amber-300/90 hover:bg-[#facc15] transition-colors"
                >
                  <span>View Package Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Native <dialog> Full-Screen Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-pkg-title"
        onClose={() => setLightboxPkg(null)}
        onCancel={() => setLightboxPkg(null)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94vw] max-w-4xl rounded-3xl bg-[#0b2239] text-white p-0 shadow-2xl border border-white/15 overflow-hidden"
      >
        {lightboxPkg && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#facc15]">
                  {lightboxPkg.category} &bull; {lightboxPkg.duration}
                </span>
                <h3 id="lightbox-pkg-title" className="text-base sm:text-xl font-bold text-white">
                  {lightboxPkg.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPkg(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
              <Image
                src={lightboxPkg.image}
                alt={lightboxPkg.imageAlt}
                width={lightboxPkg.imageWidth}
                height={lightboxPkg.imageHeight}
                className="w-full h-auto max-h-[65vh] object-contain"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0b2239]">
              <div className="space-y-1">
                <div className="text-xs text-slate-200">
                  {lightboxPkg.hasConfirmedPrice ? (
                    <span>
                      <strong className="text-[#facc15]">{lightboxPkg.priceDisplay}</strong>
                      {lightboxPkg.perPersonPrice ? ` (${lightboxPkg.perPersonPrice})` : ""}
                    </span>
                  ) : (
                    <span>Price: Contact SaiShree Tours for best quote</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2">{lightboxPkg.overview}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href={`/packages/${lightboxPkg.slug}`}
                  onClick={() => setLightboxPkg(null)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#facc15] hover:bg-amber-300 text-[#0b2239] text-xs font-extrabold"
                >
                  <span>Full Itinerary</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={getPackageWhatsAppUrl(lightboxPkg.shortTitle, lightboxPkg.duration)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`lightbox_${lightboxPkg.slug}`)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#1fb958] text-white text-xs font-extrabold"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
