/**
 * Centralized Google Ads and Google Tag Manager tracking utility
 * Website: https://www.saishreetours.com
 *
 * Google Ads Tag ID: AW-11426591614
 * GTM Container ID: GTM-WB8NNL5D (Managed in layout.tsx)
 */

export const GOOGLE_ADS_ID = "AW-11426591614";
export const GTM_ID = "GTM-WB8NNL5D";

export const GOOGLE_ADS_CONVERSIONS = {
  // Contact Form Submission (Submit Lead Form)
  CONTACT_FORM_SUBMIT: "AW-11426591614/v0eVCOHc67IdEP7mz8gq",

  // Contact (1) Conversion - Direct Phone Call / Outbound Contact Action (Value: 1.0 INR)
  CONTACT_CALL_CLICK: "AW-11426591614/g5U-CJOnh7QdEP7mz8gq",

  // WhatsApp Click conversion label (Kept separate - populated only when dedicated label is provided)
  WHATSAPP_CLICK: "",

  // Booking Form Submission conversion label (Kept separate - populated only when dedicated label is provided)
  BOOKING_FORM_SUBMIT: "",
} as const;

// Guard against duplicate rapid firing (debounce window: 2000ms)
let lastContactFormSubmitTime = 0;
let lastCallClickTime = 0;
let lastWhatsAppClickTime = 0;

/**
 * Track successful Contact Form submission
 * Fires ONLY after form inputs pass validation.
 * Event: AW-11426591614/v0eVCOHc67IdEP7mz8gq
 */
export function trackContactFormConversion(): boolean {
  if (typeof window === "undefined") return false;

  const now = Date.now();
  if (now - lastContactFormSubmitTime < 2000) {
    // Prevent duplicate rapid submissions
    return false;
  }
  lastContactFormSubmitTime = now;

  if (typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "conversion", {
      send_to: GOOGLE_ADS_CONVERSIONS.CONTACT_FORM_SUBMIT,
    });
    return true;
  } else if (Array.isArray((window as any).dataLayer)) {
    (window as any).dataLayer.push({
      event: "conversion",
      send_to: GOOGLE_ADS_CONVERSIONS.CONTACT_FORM_SUBMIT,
    });
    return true;
  }

  return false;
}

/**
 * Exact implementation of Google Ads gtag_report_conversion for Contact (1)
 * Used for direct click-to-call links (tel:) and contact clicks.
 * Event: AW-11426591614/g5U-CJOnh7QdEP7mz8gq with value: 1.0 INR
 */
export function gtag_report_conversion(url?: string): boolean {
  if (typeof window === "undefined") return false;

  const now = Date.now();
  if (now - lastCallClickTime < 1500) {
    // Avoid double firing when clicked rapidly
    return false;
  }
  lastCallClickTime = now;

  const callback = () => {
    if (url && typeof url !== "undefined") {
      window.location.href = url;
    }
  };

  if (typeof (window as any).gtag === "function") {
    let called = false;
    const safeCallback = () => {
      if (!called) {
        called = true;
        callback();
      }
    };

    // Fallback safety timeout (500ms) in case tag callback is blocked or delayed
    const timer = setTimeout(safeCallback, 500);

    (window as any).gtag("event", "conversion", {
      send_to: GOOGLE_ADS_CONVERSIONS.CONTACT_CALL_CLICK,
      value: 1.0,
      currency: "INR",
      event_callback: () => {
        clearTimeout(timer);
        safeCallback();
      },
    });
  } else if (url && typeof url !== "undefined") {
    window.location.href = url;
  }

  return false;
}

/**
 * Alias for tracking click-to-call actions
 */
export const trackPhoneCallConversion = gtag_report_conversion;

/**
 * Track genuine WhatsApp button clicks
 * NOTE: Per strict requirements, does NOT use either Contact conversion label.
 * Pushes separate 'whatsapp_click' event to dataLayer / gtag.
 */
export function trackWhatsAppClick(source = "general"): void {
  if (typeof window === "undefined") return;

  const now = Date.now();
  if (now - lastWhatsAppClickTime < 1500) {
    return;
  }
  lastWhatsAppClickTime = now;

  if (typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "whatsapp_click", {
      event_category: "Engagement",
      event_label: source,
      source,
    });

    // If a dedicated WhatsApp conversion label is added in the future
    if (GOOGLE_ADS_CONVERSIONS.WHATSAPP_CLICK) {
      (window as any).gtag("event", "conversion", {
        send_to: GOOGLE_ADS_CONVERSIONS.WHATSAPP_CLICK,
      });
    }
  } else if (Array.isArray((window as any).dataLayer)) {
    (window as any).dataLayer.push({
      event: "whatsapp_click",
      source,
    });
  }
}

/**
 * Track genuine Booking Form submissions
 * NOTE: Kept separate from Contact form; does NOT fire Contact labels.
 */
export function trackBookingFormSubmission(details?: {
  tripType?: string;
  pickupLocation?: string;
  dropLocation?: string;
  vehicle?: string;
}): void {
  if (typeof window === "undefined") return;

  if (typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "booking_form_submission", {
      event_category: "Lead",
      trip_type: details?.tripType,
      vehicle: details?.vehicle,
      pickup: details?.pickupLocation,
      drop: details?.dropLocation,
    });

    // If a dedicated Booking Form conversion label is added in the future
    if (GOOGLE_ADS_CONVERSIONS.BOOKING_FORM_SUBMIT) {
      (window as any).gtag("event", "conversion", {
        send_to: GOOGLE_ADS_CONVERSIONS.BOOKING_FORM_SUBMIT,
      });
    }
  } else if (Array.isArray((window as any).dataLayer)) {
    (window as any).dataLayer.push({
      event: "booking_form_submission",
      ...details,
    });
  }
}

// Bind to window for global inline accessibility if required
if (typeof window !== "undefined") {
  (window as any).gtag_report_conversion = gtag_report_conversion;
}
