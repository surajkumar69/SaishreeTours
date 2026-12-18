"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BedDouble, Wind, Palmtree, MessageCircle, Phone, Info, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { PACKAGE_IMAGES } from "@/lib/images";
import { KONKAN_ACCOMMODATION_RATES } from "@/lib/promotionalPackages";
import { getPackageWhatsAppUrl } from "@/lib/whatsapp";
import { gtag_report_conversion, trackWhatsAppClick } from "@/lib/gtag";

export default function KonkanAccommodation() {
  const stayTypes = ["Coastal Homestays", "Beachside Resorts", "Family Hotels"];
  const coastalHubs = ["Diveagar", "Devgad", "Malvan", "Tarkarli", "Nivati", "Harihareshwar"];

  return (
    <section
      id="konkan-accommodation"
      className="py-20 sm:py-24 bg-[#0b2239] text-white border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={PACKAGE_IMAGES.konkanHomestayStays}
                alt="Konkan coastal homestay cottage amid coconut trees near beach"
                width={1200}
                height={900}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3.5 left-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-[#facc15] text-[#0b2239] shadow-md">
                  <Palmtree className="w-3.5 h-3.5" />
                  Konkan Stay Options
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {coastalHubs.map((hub) => (
                <span
                  key={hub}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-sky-100"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>

          {/* Right Rates & Details Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#facc15]">
                Homestay &amp; Accommodation
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Konkan Homestay, Hotel &amp; Resort Stays
              </h2>
              <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed">
                Complete your Konkan beach getaway with clean, family-friendly coastal stays
                coordinated seamlessly alongside your cab package from Pune or Mumbai.
              </p>
            </div>

            {/* Stay Category Pills */}
            <div className="flex flex-wrap gap-2">
              {stayTypes.map((type) => (
                <span
                  key={type}
                  className="px-3.5 py-1.5 rounded-xl bg-sky-900/60 border border-sky-400/30 text-xs font-bold text-white"
                >
                  {type}
                </span>
              ))}
            </div>

            {/* Promotional Room Rate Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KONKAN_ACCOMMODATION_RATES.map((room, idx) => (
                <div
                  key={room.type}
                  className="p-5 sm:p-6 rounded-2xl bg-white/10 border border-white/15 hover:border-[#facc15]/70 transition-colors space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                      {idx === 0 ? (
                        <BedDouble className="w-4 h-4 text-[#facc15]" />
                      ) : (
                        <Wind className="w-4 h-4 text-sky-300" />
                      )}
                      {room.type}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-sky-200">
                      Promotional Rate
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#facc15]">
                      {room.rate}
                    </span>
                    <span className="text-xs text-sky-200 font-semibold">{room.unit}</span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed">{room.description}</p>
                </div>
              ))}
            </div>

            {/* Availability Disclaimer */}
            <div className="p-4 rounded-2xl bg-sky-950/80 border border-sky-500/30 flex items-start gap-2.5 text-xs text-sky-100">
              <Info className="w-4 h-4 text-[#facc15] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Note:</strong> Room availability, seasonal tariffs, and exact accommodation
                rates are subject to confirmation at the time of booking.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getPackageWhatsAppUrl("Konkan Homestay & Beach Accommodation (Non-AC ₹1,999 / AC ₹2,499)")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("konkan_accommodation")}
                className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb958] text-white text-xs sm:text-sm font-extrabold shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Enquire Stay Availability on WhatsApp</span>
              </a>

              <Link
                href="/packages/konkan-homestay-stays"
                className="min-h-[46px] inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#facc15] hover:bg-amber-300 text-[#0b2239] text-xs font-extrabold"
              >
                <span>View Stay Package</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                onClick={() => gtag_report_conversion(`tel:${BUSINESS_INFO.phoneRaw}`)}
                className="min-h-[46px] inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold"
              >
                <Phone className="w-4 h-4 text-[#facc15]" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
