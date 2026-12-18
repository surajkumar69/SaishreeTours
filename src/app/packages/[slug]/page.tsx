import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Clock,
  MapPin,
  CheckCircle2,
  Tag,
  BedDouble,
  Car,
  Users,
  MessageCircle,
  Phone,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileStickyBar from "@/components/MobileStickyBar";
import PackageEnquiryForm from "@/components/PackageEnquiryForm";
import PackageGalleryLightbox from "@/components/PackageGalleryLightbox";
import { BUSINESS_INFO } from "@/lib/constants";
import {
  PROMOTIONAL_PACKAGES,
  POSTER_VEHICLES,
} from "@/lib/promotionalPackages";
import { getPackageWhatsAppUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROMOTIONAL_PACKAGES.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = PROMOTIONAL_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) {
    return { title: "Package Not Found | SaiShree Tours" };
  }
  return {
    title: pkg.seoTitle,
    description: pkg.seoDescription,
    alternates: {
      canonical: `https://saishreetours.vercel.app/packages/${pkg.slug}`,
    },
    openGraph: {
      title: pkg.seoTitle,
      description: pkg.seoDescription,
      url: `https://saishreetours.vercel.app/packages/${pkg.slug}`,
      images: [
        {
          url: pkg.image,
          width: pkg.imageWidth,
          height: pkg.imageHeight,
          alt: pkg.imageAlt,
        },
      ],
      type: "article",
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PROMOTIONAL_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();

  const relatedPackages = PROMOTIONAL_PACKAGES.filter((p) =>
    pkg.relatedSlugs.includes(p.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.overview,
    touristType: "Family, Couples, Corporate & Group Travellers",
    provider: {
      "@type": "TravelAgency",
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.phone,
      url: "https://www.saishreetours.com",
    },
    itinerary: pkg.destinationsCovered.map((spot) => ({
      "@type": "Place",
      name: spot,
    })),
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-[#0b2239] text-white py-12 sm:py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-sky-200 mb-6">
              <Link href="/" className="hover:text-[#facc15]">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <Link href="/#packages" className="hover:text-[#facc15]">
                Explore Our Tour Packages
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[#facc15] font-bold">{pkg.shortTitle}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Text Summary */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-[#facc15] text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{pkg.category}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                  {pkg.title}
                </h1>

                <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed">
                  {pkg.overview}
                </p>

                {/* Duration, Route & Price Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-200 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#facc15]" />
                      <span>Duration</span>
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                      {pkg.duration}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-200 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[#facc15]" />
                      <span>Package Price</span>
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-[#facc15] mt-1">
                      {pkg.priceDisplay}
                    </div>
                    {pkg.perPersonPrice && (
                      <div className="text-xs text-sky-100 font-semibold mt-0.5">
                        {pkg.perPersonPrice}
                      </div>
                    )}
                  </div>
                </div>

                {pkg.route && (
                  <div className="p-3.5 rounded-2xl bg-sky-950/70 border border-sky-400/25 text-xs text-sky-100 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#facc15] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white">Route: </span>
                      <span>{pkg.route}</span>
                    </div>
                  </div>
                )}

                {pkg.priceNotes && (
                  <p className="text-xs text-sky-200/80 italic">{pkg.priceNotes}</p>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={getPackageWhatsAppUrl(pkg.shortTitle, pkg.duration)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb958] text-white text-xs sm:text-sm font-extrabold shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold"
                  >
                    <Phone className="w-4 h-4 text-[#facc15]" />
                    <span>Call {BUSINESS_INFO.phone}</span>
                  </a>
                </div>
              </div>

              {/* Right Hero Poster Photograph */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    width={pkg.imageWidth}
                    height={pkg.imageHeight}
                    priority
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content: Sightseeing, Highlights, Inclusions, Accommodation & Enquiry Form */}
        <section className="py-16 sm:py-20 bg-[#f4f8fc] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              {/* Tour Highlights */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#0b2239]">Tour Highlights</h2>
                <ul className="space-y-3">
                  {pkg.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sightseeing Locations / Services Covered */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#0b2239]">
                  Available Sightseeing Locations &amp; Coverage
                </h2>
                <div className="flex flex-wrap gap-2">
                  {pkg.destinationsCovered.map((spot) => (
                    <span
                      key={spot}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-100 text-xs sm:text-sm font-bold text-[#0b2239]"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#0284c7]" />
                      {spot}
                    </span>
                  ))}
                </div>
              </div>

              {/* Package Inclusions & Accommodation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <h2 className="text-lg font-black text-[#0b2239]">Package Inclusions</h2>
                  <ul className="space-y-2">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <div className="flex items-center gap-2">
                    <BedDouble className="w-5 h-5 text-[#0284c7]" />
                    <h2 className="text-lg font-black text-[#0b2239]">Accommodation Info</h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pkg.accommodationInfo}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sticky Enquiry Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <PackageEnquiryForm packageTitle={pkg.shortTitle} duration={pkg.duration} />
              </div>
            </div>
          </div>
        </section>

        {/* Destination Visual Gallery (With Lightbox) */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0284c7]">
                Visual Highlights
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0b2239] mt-1">
                Destination &amp; Experience Gallery
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Click any photograph below to view it in full-screen lightbox mode.
              </p>
            </div>

            <PackageGalleryLightbox items={pkg.gallery} />
          </div>
        </section>

        {/* Available Vehicle Options (All 7 Poster Vehicles) */}
        <section className="py-16 bg-[#f4f8fc] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0284c7]">
                Fleet Options
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0b2239] mt-1">
                Available Vehicle Options
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Choose from well-maintained, AC chauffeur-driven vehicles matching your group size.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {POSTER_VEHICLES.map((veh) => (
                <div
                  key={veh.name}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={veh.image}
                        alt={`${veh.name} (${veh.capacity}) - SaiShree Tours`}
                        width={1200}
                        height={800}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-bold text-[#0b2239] flex items-center gap-1.5">
                        <Car className="w-4 h-4 text-[#0284c7] shrink-0" />
                        <span>{veh.name}</span>
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 mt-1 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#eab308]" />
                        <span>{veh.capacity}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Linking: Related Packages */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#0b2239]">
                Explore More SaiShree Tours Packages
              </h2>
              <Link
                href="/#packages"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0284c7] hover:underline"
              >
                <span>View All 10 Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPackages.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/packages/${rel.slug}`}
                  className="group p-5 rounded-2xl bg-[#f4f8fc] border border-slate-200 hover:border-[#0284c7] transition-all flex flex-col justify-between space-y-3"
                >
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284c7]">
                      {rel.category} &bull; {rel.duration}
                    </span>
                    <h3 className="text-base font-bold text-[#0b2239] group-hover:text-[#0284c7] mt-1">
                      {rel.shortTitle}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{rel.overview}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0b2239]">
                    <span>Explore Package</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
}
