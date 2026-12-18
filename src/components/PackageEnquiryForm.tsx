"use client";

import React, { useState, useId, useSyncExternalStore } from "react";
import { MessageCircle, Send, AlertCircle, CheckCircle2, Phone, Building } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { POSTER_VEHICLES } from "@/lib/promotionalPackages";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { gtag_report_conversion, trackContactFormConversion, trackWhatsAppClick } from "@/lib/gtag";

interface PackageEnquiryFormProps {
  packageTitle: string;
  duration: string;
}

export default function PackageEnquiryForm({
  packageTitle,
  duration,
}: PackageEnquiryFormProps) {
  const uid = useId();
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("4");
  const [selectedVehicle, setSelectedVehicle] = useState(
    `${POSTER_VEHICLES[1].name} (${POSTER_VEHICLES[1].capacity})`
  );
  const [notes, setNotes] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const minDate = useSyncExternalStore(
    () => () => {},
    () => new Date().toISOString().split("T")[0],
    () => ""
  );
  const effectiveDate = travelDate || minDate;

  const nameValid = customerName.trim().length >= 2;
  const phoneDigits = mobileNumber.replace(/\D/g, "");
  const phoneValid = phoneDigits.length >= 10 && phoneDigits.length <= 13;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ customerName: true, mobileNumber: true });

    if (!nameValid) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      document.getElementById(`${uid}-name`)?.focus();
      return;
    }
    if (!phoneValid) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      document.getElementById(`${uid}-phone`)?.focus();
      return;
    }

    setErrorMsg(null);
    trackContactFormConversion();
    trackWhatsAppClick(`pkg_detail_form_${packageTitle}`);

    const url = getWhatsAppBookingUrl({
      packageName: `${packageTitle} (${duration})`,
      pickupDate: effectiveDate,
      passengers: travellers,
      vehicle: selectedVehicle,
      customMessage: `Customer: ${customerName.trim()} | Mobile: ${mobileNumber.trim()}${
        notes.trim() ? ` | Notes: ${notes.trim()}` : ""
      }`,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${uid}-heading`}
      className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-4"
    >
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0284c7]">
          Instant Package Enquiry
        </span>
        <h2 id={`${uid}-heading`} className="text-xl sm:text-2xl font-black text-[#0b2239] mt-0.5">
          Enquire for {packageTitle}
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          Submit your preferred travel date and vehicle to get itinerary &amp; availability on
          WhatsApp.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
          <span>Your enquiry has been prepared for WhatsApp.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${uid}-name`} className="text-xs font-bold text-slate-800">
            Your Name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="customerName"
            type="text"
            required
            autoComplete="name"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            onBlur={() => setTouched((p) => ({ ...p, customerName: true }))}
            aria-invalid={touched.customerName && !nameValid ? "true" : undefined}
            placeholder="Full Name"
            className="w-full min-h-[46px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0284c7]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${uid}-phone`} className="text-xs font-bold text-slate-800">
            Mobile Number <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="mobileNumber"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            onBlur={() => setTouched((p) => ({ ...p, mobileNumber: true }))}
            aria-invalid={touched.mobileNumber && !phoneValid ? "true" : undefined}
            placeholder="+91 98XXXXXXXX"
            className="w-full min-h-[46px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0284c7]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${uid}-date`} className="text-xs font-bold text-slate-800">
            Travel Date
          </label>
          <input
            id={`${uid}-date`}
            name="travelDate"
            type="date"
            min={minDate}
            value={effectiveDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0284c7]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${uid}-travellers`} className="text-xs font-bold text-slate-800">
            Number of Travellers
          </label>
          <input
            id={`${uid}-travellers`}
            name="travellers"
            type="text"
            inputMode="numeric"
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            placeholder="e.g. 4"
            className="w-full min-h-[46px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0284c7]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${uid}-vehicle`} className="text-xs font-bold text-slate-800">
          Preferred Vehicle
        </label>
        <select
          id={`${uid}-vehicle`}
          name="preferredVehicle"
          value={selectedVehicle}
          onChange={(e) => setSelectedVehicle(e.target.value)}
          className="w-full min-h-[46px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0284c7]"
        >
          {POSTER_VEHICLES.map((v) => (
            <option key={v.name} value={`${v.name} (${v.capacity})`}>
              {v.name} – {v.capacity}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${uid}-notes`} className="text-xs font-bold text-slate-800">
          Additional Requirements
        </label>
        <textarea
          id={`${uid}-notes`}
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Pickup city, hotel/homestay preference (AC / Non-AC), or special requests..."
          className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0284c7]"
        />
      </div>

      <button
        type="submit"
        className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#1fb958] text-white text-sm font-extrabold shadow-md transition-colors cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 fill-white" />
        <span>Send Package Enquiry on WhatsApp</span>
        <Send className="w-3.5 h-3.5" />
      </button>

      <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          onClick={() => gtag_report_conversion(`tel:${BUSINESS_INFO.phoneRaw}`)}
          className="inline-flex items-center gap-1.5 font-bold text-[#0b2239] hover:text-[#0284c7]"
        >
          <Phone className="w-3.5 h-3.5 text-[#0284c7]" />
          <span>{BUSINESS_INFO.phone}</span>
        </a>
        <a
          href={`tel:${BUSINESS_INFO.officePhoneRaw}`}
          onClick={() => gtag_report_conversion(`tel:${BUSINESS_INFO.officePhoneRaw}`)}
          className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-[#0284c7]"
        >
          <Building className="w-3.5 h-3.5 text-[#0284c7]" />
          <span>{BUSINESS_INFO.officePhone}</span>
        </a>
      </div>
    </form>
  );
}
