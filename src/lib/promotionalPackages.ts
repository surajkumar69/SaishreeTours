import { PACKAGE_IMAGES, FLEET_IMAGES } from "./images";

export type PackageCategory =
  | "Konkan Beach Tour Packages"
  | "Maharashtra Hill Station Packages"
  | "Rajasthan Holiday Packages"
  | "Special Travel Services";

export interface PackageGalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface PackageVehicleOption {
  name: string;
  capacity: string;
  image: string;
}

export interface PromotionalPackage {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  category: PackageCategory;
  duration: string;
  route?: string;
  overview: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  priceDisplay: string;
  perPersonPrice?: string;
  priceNotes?: string;
  hasConfirmedPrice: boolean;
  destinationsCovered: string[];
  highlights: string[];
  inclusions: string[];
  accommodationInfo: string;
  gallery: PackageGalleryItem[];
  relatedSlugs: string[];
}

export const POSTER_VEHICLES: PackageVehicleOption[] = [
  {
    name: "Swift Dzire / Xcent",
    capacity: "4+1 Seater",
    image: FLEET_IMAGES.swiftDzire,
  },
  {
    name: "Maruti Ertiga",
    capacity: "6+1 Seater",
    image: FLEET_IMAGES.marutiErtiga,
  },
  {
    name: "Kia Carens",
    capacity: "6+1 Seater",
    image: FLEET_IMAGES.kiaCarens,
  },
  {
    name: "Toyota Innova",
    capacity: "6+1 / 7+1 Seater",
    image: FLEET_IMAGES.toyotaInnova,
  },
  {
    name: "Toyota Innova Crysta",
    capacity: "6+1 / 7+1 Seater",
    image: FLEET_IMAGES.innovaCrysta,
  },
  {
    name: "Mahindra XUV500",
    capacity: "7+1 Seater",
    image: FLEET_IMAGES.mahindraXuv500,
  },
  {
    name: "Tempo Traveller",
    capacity: "12 / 17 / 20 Seater",
    image: FLEET_IMAGES.tempoTraveller17,
  },
];

export const KONKAN_ACCOMMODATION_RATES = [
  {
    type: "Non-AC Room",
    rate: "₹1,999",
    unit: "per night",
    description:
      "Clean, comfortable coastal homestay or resort room ideal for breezy Konkan evenings and budget-friendly family getaways.",
  },
  {
    type: "AC Room",
    rate: "₹2,499",
    unit: "per night",
    description:
      "Air-conditioned hotel, resort, or coastal homestay room designed for relaxed afternoon rest after beach sightseeing.",
  },
] as const;

export const PROMOTIONAL_PACKAGES: PromotionalPackage[] = [
  // A. KONKAN BEACH TOUR PACKAGES (4)
  {
    slug: "devgad-beaches-tour",
    order: 1,
    title: "Devgad Beaches Tour – 2 Nights / 3 Days",
    shortTitle: "Devgad Beaches Tour",
    category: "Konkan Beach Tour Packages",
    duration: "2 Nights / 3 Days",
    route: "Pune → Devgad → Talasari → Kunkeshwar → Vijaydurg → Pune",
    overview:
      "Explore the uncrowded golden shores and historic coastal citadels of Sindhudurg on a 2 Nights / 3 Days Devgad Beaches Tour with SaiShree Tours. Experience Devgad Beach, Talasari Beach, Kunkeshwar Beach, and historic Vijaydurg Fort in clean, chauffeur-driven AC vehicles.",
    seoTitle: "Devgad Beaches Tour – 2 Nights / 3 Days | Konkan Packages | SaiShree Tours",
    seoDescription:
      "Book the 2 Nights / 3 Days Devgad Beaches Tour covering Devgad Beach, Talasari Beach, Kunkeshwar Beach, and Vijaydurg with SaiShree Tours. Enquire on WhatsApp +91 85308 47555.",
    image: PACKAGE_IMAGES.devgadBeaches,
    imageAlt: "Devgad Beach golden coastline, swaying coconut palms, and coastal windmills for 2 Nights 3 Days Konkan tour",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: ["Devgad Beach", "Talasari Beach", "Kunkeshwar Beach", "Vijaydurg"],
    highlights: [
      "Relaxed walks along clean Devgad Beach and coastal windmill ridge",
      "Seaside darshan at historic Kunkeshwar Temple & Beach",
      "Explore tranquil Talasari Beach coastline",
      "Heritage tour of the 12th-century Vijaydurg sea fortress",
    ],
    inclusions: [
      "Chauffeur-driven AC transport option from Swift Dzire/Xcent to Tempo Traveller",
      "Customizable 2 Nights / 3 Days sightseeing schedule — full package inclusions confirmed upon enquiry",
    ],
    accommodationInfo:
      "Konkan hotel, resort, and homestay options available (Promotional Konkan stay rates: Non-AC Room ₹1,999/night & AC Room ₹2,499/night — availability and rates subject to confirmation).",
    gallery: [
      {
        src: PACKAGE_IMAGES.devgadBeaches,
        alt: "Devgad Beach shoreline and coastal palms",
        caption: "Devgad Beach & Coastal Windmill Ridge",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryKonkanLighthouse,
        alt: "Konkan coastal lighthouse overlooking Arabian Sea waves",
        caption: "Konkan Coastline & Lighthouse Views",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryKonkanShore,
        alt: "Palm-lined coastal walkway along Konkan shoreline",
        caption: "Scenic Konkan Coastal Promenade",
        width: 1200,
        height: 900,
      },
    ],
    relatedSlugs: [
      "nivati-bhogwe-devbag-tarkarli",
      "malvan-tarkarli-beach-tour",
      "konkan-homestay-stays",
    ],
  },
  {
    slug: "nivati-bhogwe-devbag-tarkarli",
    order: 2,
    title: "Nivati, Bhogwe, Devbag and Tarkarli – 3 Nights / 4 Days",
    shortTitle: "Nivati, Bhogwe, Devbag & Tarkarli",
    category: "Konkan Beach Tour Packages",
    duration: "3 Nights / 4 Days",
    route: "Pune → Nivati → Bhogwe → Devbag Sangam → Tarkarli → Pune",
    overview:
      "Journey across South Konkan's most scenic beaches over 3 Nights / 4 Days. Discover secluded Nivati Beach, palm-fringed Bhogwe Beach, the river-sea confluence at Devbag Sangam, crystal-clear Tarkarli Beach, and Tsunami Island.",
    seoTitle: "Nivati, Bhogwe, Devbag & Tarkarli – 3 Nights / 4 Days | SaiShree Tours",
    seoDescription:
      "Explore Nivati Beach, Bhogwe Beach, Devbag Sangam, Tarkarli Beach, and Tsunami Island on our 3 Nights / 4 Days Konkan tour with SaiShree Tours.",
    image: PACKAGE_IMAGES.nivatiBhogweDevbagTarkarli,
    imageAlt: "Aerial view of Nivati crescent bay and turquoise Konkan coast for 3 Nights 4 Days tour",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: [
      "Nivati Beach",
      "Bhogwe Beach",
      "Devbag Sangam",
      "Tarkarli Beach",
      "Tsunami Island",
    ],
    highlights: [
      "Uncrowded crescent cove and coastal views at Nivati Beach",
      "Peaceful palm-lined sands of Bhogwe Beach",
      "Boating confluence experience at Devbag Sangam",
      "Crystal-clear turquoise shallows at Tarkarli Beach & Tsunami Island",
    ],
    inclusions: [
      "Dedicated private cab or Tempo Traveller for the full 3 Nights / 4 Days circuit",
      "Custom itinerary coordination — exact package inclusions confirmed upon WhatsApp enquiry",
    ],
    accommodationInfo:
      "Konkan homestay, resort, and hotel options available (Promotional Konkan stay rates: Non-AC Room ₹1,999/night & AC Room ₹2,499/night — availability and rates subject to confirmation).",
    gallery: [
      {
        src: PACKAGE_IMAGES.nivatiBhogweDevbagTarkarli,
        alt: "Nivati crescent bay surrounded by green coastal headlands",
        caption: "Nivati Crescent Bay",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/destinations/2-tarkarli-beach.jpg",
        alt: "Tarkarli Beach white sand and turquoise water",
        caption: "Tarkarli Beach Turquoise Shallows",
        width: 1200,
        height: 800,
      },
      {
        src: PACKAGE_IMAGES.konkanHomestayStays,
        alt: "Coastal Konkan homestay cottage amid coconut palms",
        caption: "Coastal Homestay & Cottage Options",
        width: 1200,
        height: 900,
      },
    ],
    relatedSlugs: [
      "malvan-tarkarli-beach-tour",
      "devgad-beaches-tour",
      "konkan-homestay-stays",
    ],
  },
  {
    slug: "diveagar-harihareshwar-shrivardhan",
    order: 3,
    title: "Diveagar, Harihareshwar and Shrivardhan – 1 Night / 2 Days",
    shortTitle: "Diveagar, Harihareshwar & Shrivardhan",
    category: "Konkan Beach Tour Packages",
    duration: "1 Night / 2 Days",
    route: "Pune → Diveagar → Shrivardhan → Harihareshwar → Pune",
    overview:
      "Perfect for a refreshing weekend escape, this 1 Night / 2 Days Raigad Konkan circuit covers Diveagar Beach, sacred Harihareshwar Temple, Shrivardhan Beach, quiet Aravi Beach, and Suvarnadurg Fort.",
    seoTitle: "Diveagar, Harihareshwar & Shrivardhan – 1 Night / 2 Days | SaiShree Tours",
    seoDescription:
      "Book a 1 Night / 2 Days weekend tour to Diveagar Beach, Harihareshwar Temple, Shrivardhan Beach, Aravi Beach, and Suvarnadurg Fort with SaiShree Tours.",
    image: PACKAGE_IMAGES.diveagarHarihareshwarShrivardhan,
    imageAlt: "Harihareshwar rocky basalt coast curving toward Diveagar golden sandy beach",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: [
      "Diveagar Beach",
      "Harihareshwar Temple",
      "Shrivardhan Beach",
      "Aravi Beach",
      "Suvarnadurg Fort",
    ],
    highlights: [
      "Morning coastal strolls along Diveagar Beach and Suvarna Ganesh darshan",
      "Sacred temple visit & coastal pradakshina path at Harihareshwar",
      "Scenic coastal drive through Shrivardhan and Aravi Beach",
      "Sightseeing connection toward historic Suvarnadurg Fort",
    ],
    inclusions: [
      "Round-trip Pune / Mumbai pickup and drop in your chosen AC vehicle",
      "Flexible 1 Night / 2 Days schedule — full inclusions confirmed upon enquiry",
    ],
    accommodationInfo:
      "Diveagar & Konkan beach resort, hotel, and homestay options available (Promotional Konkan stay rates: Non-AC Room ₹1,999/night & AC Room ₹2,499/night — availability and rates subject to confirmation).",
    gallery: [
      {
        src: PACKAGE_IMAGES.diveagarHarihareshwarShrivardhan,
        alt: "Harihareshwar basalt cliffs and Diveagar sandy shore",
        caption: "Harihareshwar Coast & Diveagar Bay",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.gallerySuvarnaGanesh,
        alt: "Traditional Konkani stone Ganesh temple courtyard",
        caption: "Suvarna Ganesh Temple Architecture",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/destinations/1-diveagar-beach.jpg",
        alt: "Diveagar Beach palm-lined sandy shoreline",
        caption: "Diveagar Beach Shoreline",
        width: 1200,
        height: 800,
      },
    ],
    relatedSlugs: [
      "devgad-beaches-tour",
      "konkan-homestay-stays",
      "mahabaleshwar-tour",
    ],
  },
  {
    slug: "malvan-tarkarli-beach-tour",
    order: 4,
    title: "Malvan and Tarkarli Beach Tour – 3 Nights / 4 Days",
    shortTitle: "Malvan & Tarkarli Beach Tour",
    category: "Konkan Beach Tour Packages",
    duration: "3 Nights / 4 Days",
    route: "Pune → Malvan → Sindhudurg Fort → Tarkarli → Devbag Sangam → Pune",
    overview:
      "Enjoy four sun-filled days along the Sindhudurg coastline with our 3 Nights / 4 Days Malvan and Tarkarli Beach Tour. Visit historic Sindhudurg Fort, Devbag Sangam, Tsunami Island, and the turquoise shores of Malvan and Tarkarli.",
    seoTitle: "Malvan and Tarkarli Beach Tour – 3 Nights / 4 Days | SaiShree Tours",
    seoDescription:
      "Book the 3 Nights / 4 Days Malvan and Tarkarli Beach Tour visiting Sindhudurg Fort, Devbag Sangam, and Tsunami Island with SaiShree Tours.",
    image: PACKAGE_IMAGES.malvanTarkarli,
    imageAlt: "Sindhudurg island sea fortress surrounded by crystal-clear turquoise water near Malvan and Tarkarli",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: [
      "Malvan Beach",
      "Tarkarli Beach",
      "Sindhudurg Fort",
      "Devbag Sangam",
      "Tsunami Island",
    ],
    highlights: [
      "Boat ride and fort exploration at historic Sindhudurg Sea Fort",
      "Clear coastal waters and backwater boating at Tarkarli & Devbag Sangam",
      "Sandbar visit to Tsunami Island",
      "Authentic Malvani coastal sightseeing at a relaxed pace",
    ],
    inclusions: [
      "Comfortable AC family or group vehicle from Pune",
      "Tailored sightseeing itinerary — exact package inclusions confirmed upon enquiry",
    ],
    accommodationInfo:
      "Konkan beach resorts, hotels, and homestays available (Promotional Konkan stay rates: Non-AC Room ₹1,999/night & AC Room ₹2,499/night — availability and rates subject to confirmation).",
    gallery: [
      {
        src: PACKAGE_IMAGES.malvanTarkarli,
        alt: "Sindhudurg Fort surrounded by clear emerald-blue sea",
        caption: "Sindhudurg Island Sea Fort",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/destinations/3-malvan-beach.jpg",
        alt: "Malvan golden beach with fishing boats at sunset",
        caption: "Malvan Beach Sunset",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/destinations/2-tarkarli-beach.jpg",
        alt: "Tarkarli Beach clear coastal waters",
        caption: "Tarkarli Coastline",
        width: 1200,
        height: 800,
      },
    ],
    relatedSlugs: [
      "nivati-bhogwe-devbag-tarkarli",
      "devgad-beaches-tour",
      "konkan-homestay-stays",
    ],
  },

  // B. MAHARASHTRA HILL STATION PACKAGES (2)
  {
    slug: "mahabaleshwar-tour",
    order: 5,
    title: "Mahabaleshwar – 1 Night / 2 Days",
    shortTitle: "Mahabaleshwar (1N / 2D)",
    category: "Maharashtra Hill Station Packages",
    duration: "1 Night / 2 Days",
    route: "Pune → Mahabaleshwar Viewpoints → Pratapgad Fort → Pune",
    overview:
      "Unwind amidst cool Sahyadri mountain air on our 1 Night / 2 Days Mahabaleshwar tour. Cover iconic viewpoints including Venna Lake, Mapro Garden, Arthur's Seat, Elephant's Head Point, Wilson Point, Pratapgad Fort, and Lingmala Waterfall.",
    seoTitle: "Mahabaleshwar – 1 Night / 2 Days Tour Package | SaiShree Tours",
    seoDescription:
      "Book a 1 Night / 2 Days Mahabaleshwar weekend tour visiting Venna Lake, Mapro Garden, Arthur's Seat, Wilson Point, Pratapgad Fort & Lingmala Waterfall.",
    image: PACKAGE_IMAGES.mahabaleshwar1n2d,
    imageAlt: "Scenic misty green Sahyadri mountain valley in Mahabaleshwar Maharashtra",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: [
      "Venna Lake",
      "Mapro Garden",
      "Arthur's Seat",
      "Elephant's Head Point",
      "Wilson Point",
      "Pratapgad Fort",
      "Lingmala Waterfall",
    ],
    highlights: [
      "Boating and evening strolls at scenic Venna Lake",
      "Fresh strawberry treats at Mapro Garden",
      "Panoramic cliff views from Arthur's Seat & Elephant's Head Point",
      "Sunrise from Wilson Point, Lingmala Waterfall & Pratapgad Fort",
    ],
    inclusions: [
      "Doorstep Pune pickup & drop in sanitized AC vehicle",
      "Local Mahabaleshwar sightseeing transfers — full inclusions confirmed upon enquiry",
    ],
    accommodationInfo:
      "Hillside hotel and family resort booking assistance available on request — subject to confirmation.",
    gallery: [
      {
        src: PACKAGE_IMAGES.mahabaleshwar1n2d,
        alt: "Mahabaleshwar lush green mountain valley",
        caption: "Mahabaleshwar Valley View",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/mahabaleshwar/2-venna-lake.jpg",
        alt: "Venna Lake boating in Mahabaleshwar",
        caption: "Venna Lake Boating",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/mahabaleshwar/6-arthurs-seat-point.jpg",
        alt: "Arthur's Seat viewpoint cliffs in Mahabaleshwar",
        caption: "Arthur's Seat Viewpoint",
        width: 1200,
        height: 800,
      },
    ],
    relatedSlugs: [
      "mahabaleshwar-panchgani-tour",
      "diveagar-harihareshwar-shrivardhan",
      "pune-mumbai-daily-cab",
    ],
  },
  {
    slug: "mahabaleshwar-panchgani-tour",
    order: 6,
    title: "Mahabaleshwar and Panchgani – 2 Nights / 3 Days",
    shortTitle: "Mahabaleshwar & Panchgani (2N / 3D)",
    category: "Maharashtra Hill Station Packages",
    duration: "2 Nights / 3 Days",
    route: "Pune → Panchgani Table Land → Mahabaleshwar → Pratapgad → Pune",
    overview:
      "Experience Maharashtra's beloved twin hill stations over 2 Nights / 3 Days. Explore Panchgani Table Land along with Mahabaleshwar's Arthur's Seat, Venna Lake, Mapro Garden, Elephant's Head Point, Wilson Point, Pratapgad Fort, and Lingmala Waterfall.",
    seoTitle: "Mahabaleshwar and Panchgani – 2 Nights / 3 Days Package | SaiShree Tours",
    seoDescription:
      "Book the 2 Nights / 3 Days Mahabaleshwar and Panchgani holiday covering Panchgani Table Land, Venna Lake, Mapro Garden, Arthur's Seat & Pratapgad Fort.",
    image: PACKAGE_IMAGES.mahabaleshwarPanchgani2n3d,
    imageAlt: "Golden sunset over terraced Panchgani hills and Mahabaleshwar valleys",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: [
      "Panchgani Table Land",
      "Venna Lake",
      "Mapro Garden",
      "Arthur's Seat",
      "Elephant's Head Point",
      "Wilson Point",
      "Pratapgad Fort",
      "Lingmala Waterfall",
    ],
    highlights: [
      "Expansive volcanic plateau walks at Panchgani Table Land",
      "Strawberry farms & refreshments at Mapro Garden",
      "All major Mahabaleshwar points: Arthur's Seat, Wilson Point & Elephant's Head",
      "Historic excursion to Pratapgad Fort and Lingmala Waterfall",
    ],
    inclusions: [
      "Dedicated AC cab or Tempo Traveller for all 3 days of hill station sightseeing",
      "Hotel / resort coordination available — full inclusions confirmed upon enquiry",
    ],
    accommodationInfo:
      "Comfortable hill station hotels and resorts in Panchgani or Mahabaleshwar arranged upon confirmation.",
    gallery: [
      {
        src: PACKAGE_IMAGES.mahabaleshwarPanchgani2n3d,
        alt: "Panchgani terraced valley ridges at sunset",
        caption: "Panchgani Valley Panorama",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/destinations/6-panchgani.jpg",
        alt: "Panchgani Table Land plateau overlooking Krishna valley",
        caption: "Panchgani Table Land",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/mahabaleshwar/4-lingmala-waterfall.jpg",
        alt: "Lingmala Waterfall near Mahabaleshwar",
        caption: "Lingmala Waterfall",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/mahabaleshwar/11-pratapgad-fort.jpg",
        alt: "Pratapgad Fort stone ramparts",
        caption: "Pratapgad Fort",
        width: 1200,
        height: 800,
      },
    ],
    relatedSlugs: [
      "mahabaleshwar-tour",
      "diveagar-harihareshwar-shrivardhan",
      "jaipur-udaipur-tour",
    ],
  },

  // C. RAJASTHAN HOLIDAY PACKAGES (2)
  {
    slug: "jaipur-udaipur-tour",
    order: 7,
    title: "Jaipur and Udaipur – 4 Nights / 5 Days",
    shortTitle: "Jaipur & Udaipur (4N / 5D)",
    category: "Rajasthan Holiday Packages",
    duration: "4 Nights / 5 Days",
    route: "Jaipur (2 Nights) → Udaipur (2 Nights)",
    overview:
      "Discover Rajasthan's royal Pink City and romantic City of Lakes in a well-paced 4 Nights / 5 Days holiday: 2 nights in Jaipur followed by 2 nights in Udaipur, covering Hawa Mahal, Amber Fort, City Palace, Jantar Mantar, Jagdish Temple, Saheliyon Ki Bari, Fateh Sagar Lake, and Lake Pichola.",
    seoTitle: "Jaipur and Udaipur – 4 Nights / 5 Days Package (₹18,520/person) | SaiShree Tours",
    seoDescription:
      "Book Jaipur (2N) & Udaipur (2N) 4 Nights / 5 Days Rajasthan tour at ₹37,040 for 2 adults (₹18,520 per person). Covers Hawa Mahal, Amber Fort, City Palace & Lake Pichola.",
    image: PACKAGE_IMAGES.jaipurUdaipur4n5d,
    imageAlt: "Rose-pink sandstone archways overlooking tranquil Lake Pichola palace in Jaipur and Udaipur",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "₹37,040 (Total for 2 Adults)",
    perPersonPrice: "₹18,520 per person",
    priceNotes: "Promotional package price shown on poster (subject to travel dates & availability).",
    hasConfirmedPrice: true,
    destinationsCovered: [
      "Hawa Mahal",
      "Amber Fort",
      "City Palace",
      "Jantar Mantar",
      "Jagdish Temple",
      "Saheliyon Ki Bari",
      "Fateh Sagar Lake",
      "Lake Pichola",
    ],
    highlights: [
      "2 Nights Jaipur: Hawa Mahal, Amber Fort, City Palace & Jantar Mantar",
      "2 Nights Udaipur: Lake Pichola, Fateh Sagar Lake, Jagdish Temple & Saheliyon Ki Bari",
      "Seamless intercity transfers between Jaipur and Udaipur",
      "Confirmed poster package tariff: ₹37,040 for 2 adults (₹18,520 per person)",
    ],
    inclusions: [
      "4 Nights / 5 Days Jaipur (2N) & Udaipur (2N) itinerary — contact SaiShree Tours for full confirmed inclusions and departure dates",
    ],
    accommodationInfo:
      "2 Nights in Jaipur + 2 Nights in Udaipur hotel accommodation coordinated as per package confirmation.",
    gallery: [
      {
        src: PACKAGE_IMAGES.jaipurUdaipur4n5d,
        alt: "Sandstone palace frame overlooking Lake Pichola",
        caption: "Jaipur & Udaipur Heritage Route",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryJaipurAmber,
        alt: "Amber Fort sandstone ramparts above Maota Lake in Jaipur",
        caption: "Amber Fort, Jaipur",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryUdaipurPalace,
        alt: "Udaipur City Palace overlooking tranquil lake waters",
        caption: "City Palace & Lake Views, Udaipur",
        width: 1200,
        height: 900,
      },
    ],
    relatedSlugs: ["royal-rajasthan-tour", "mahabaleshwar-panchgani-tour", "pune-mumbai-daily-cab"],
  },
  {
    slug: "royal-rajasthan-tour",
    order: 8,
    title: "Royal Rajasthan – 7 Nights / 8 Days",
    shortTitle: "Royal Rajasthan (7N / 8D)",
    category: "Rajasthan Holiday Packages",
    duration: "7 Nights / 8 Days",
    route: "Jaipur (2 Nights) → Jodhpur (1 Night) → Jaisalmer (2 Nights) → Udaipur (2 Nights)",
    overview:
      "Embark on the grand 7 Nights / 8 Days Royal Rajasthan circuit spanning Jaipur (2 Nights), Jodhpur (1 Night), Jaisalmer (2 Nights), and Udaipur (2 Nights). Experience historic forts, desert camp stays, camel safaris, Rajasthani folk dance, Lake City Udaipur, and colorful local markets.",
    seoTitle: "Royal Rajasthan – 7 Nights / 8 Days Tour (₹29,850/person) | SaiShree Tours",
    seoDescription:
      "Book the 7 Nights / 8 Days Royal Rajasthan tour (Jaipur, Jodhpur, Jaisalmer, Udaipur) at ₹59,700 for 2 adults (₹29,850 per person) with desert camp & camel safari.",
    image: PACKAGE_IMAGES.royalRajasthan7n8d,
    imageAlt: "Golden sandstone Rajasthani cliff fortress towering above blue heritage houses at sunset",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "₹59,700 (Total for 2 Adults)",
    perPersonPrice: "₹29,850 per person",
    priceNotes: "Promotional package price shown on poster (subject to travel dates & availability).",
    hasConfirmedPrice: true,
    destinationsCovered: [
      "Jaipur (2 Nights)",
      "Jodhpur (1 Night)",
      "Jaisalmer (2 Nights)",
      "Udaipur (2 Nights)",
    ],
    highlights: [
      "Historic forts across Jaipur, Jodhpur, and Jaisalmer",
      "Authentic desert camp stay in Jaisalmer",
      "Camel safari over golden Thar dunes",
      "Traditional Rajasthani folk dance evening",
      "Lake City Udaipur sightseeing & vibrant local markets",
    ],
    inclusions: [
      "7 Nights / 8 Days Royal Rajasthan route (Jaipur 2N → Jodhpur 1N → Jaisalmer 2N → Udaipur 2N) — contact SaiShree Tours for complete confirmed inclusions",
    ],
    accommodationInfo:
      "7 Nights stay across Jaipur (2N), Jodhpur (1N), Jaisalmer including desert camp experience (2N), and Udaipur (2N), subject to confirmation.",
    gallery: [
      {
        src: PACKAGE_IMAGES.royalRajasthan7n8d,
        alt: "Jodhpur heritage fortress overlooking blue houses",
        caption: "Historic Forts & Heritage Cities",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryJaisalmerCamp,
        alt: "Jaisalmer Thar desert camp under twilight sky with camels",
        caption: "Jaisalmer Desert Camp & Camel Safari",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryUdaipurPalace,
        alt: "Lake City Udaipur white marble palace and lakeside ghats",
        caption: "Lake City Udaipur",
        width: 1200,
        height: 900,
      },
    ],
    relatedSlugs: ["jaipur-udaipur-tour", "mahabaleshwar-panchgani-tour", "pune-mumbai-daily-cab"],
  },

  // D. SPECIAL TRAVEL SERVICES (2)
  {
    slug: "pune-mumbai-daily-cab",
    order: 9,
    title: "Pune to Mumbai Daily Cab Service",
    shortTitle: "Pune to Mumbai Daily Cab",
    category: "Special Travel Services",
    duration: "Daily / One-Way & Round Trip",
    route: "Pune Doorstep Pickup ⇄ Mumbai / BOM Airport",
    overview:
      "Dependable daily cab connectivity between Pune and Mumbai with doorstep pickups, clean air-conditioned vehicles, and trained expressway chauffeurs. Supporting one-way bookings, round-trip bookings, corporate travel, family travel, airport transfers, business trips, group travel, and pilgrimage tours.",
    seoTitle: "Pune to Mumbai Daily Cab Service | One-Way & Corporate Cabs | SaiShree Tours",
    seoDescription:
      "Book Pune to Mumbai Daily Cab Service with SaiShree Tours for one-way, round-trip, airport transfers, corporate, family, group & pilgrimage travel.",
    image: PACKAGE_IMAGES.puneMumbaiDailyCab,
    imageAlt: "Scenic Sahyadri mountain expressway highway connecting Pune and Mumbai at golden hour",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Contact for Price",
    hasConfirmedPrice: false,
    destinationsCovered: [
      "Daily cab service",
      "One-way booking",
      "Round-trip booking",
      "Corporate travel",
      "Family travel",
      "Airport transfers",
      "Business trips",
      "Group travel",
      "Pilgrimage tours",
    ],
    highlights: [
      "Daily Pune ⇄ Mumbai expressway cab departures",
      "Flexible one-way and round-trip booking options",
      "24/7 airport transfers, corporate travel & business trips",
      "Spacious MPVs & Tempo Travellers for family, group & pilgrimage tours",
    ],
    inclusions: [
      "Clean AC vehicle with experienced highway chauffeur — transparent route quote shared on WhatsApp before booking confirmation",
    ],
    accommodationInfo:
      "Cab & transport service; hotel or resort stay booking can also be coordinated on request for multi-day trips.",
    gallery: [
      {
        src: PACKAGE_IMAGES.puneMumbaiDailyCab,
        alt: "Scenic winding expressway through Sahyadri hills",
        caption: "Mumbai-Pune Expressway Corridor",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryCorporateCab,
        alt: "White executive sedan outside corporate office at sunrise",
        caption: "Corporate & Airport Cab Transfers",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryExpresswayFamily,
        alt: "Family SUV parked overlooking Western Ghats valley",
        caption: "Family & Outstation Highway Travel",
        width: 1200,
        height: 900,
      },
    ],
    relatedSlugs: [
      "mahabaleshwar-tour",
      "diveagar-harihareshwar-shrivardhan",
      "konkan-homestay-stays",
    ],
  },
  {
    slug: "konkan-homestay-stays",
    order: 10,
    title: "Konkan Homestay & Coastal Resort Accommodation",
    shortTitle: "Konkan Homestay & Beach Stays",
    category: "Special Travel Services",
    duration: "Per Night Stay Options",
    route: "Diveagar • Devgad • Malvan • Tarkarli • Nivati • Harihareshwar",
    overview:
      "Complement your Konkan coastal holiday with clean, welcoming homestays, hotels, and beachside resorts coordinated by SaiShree Tours. Promotional Konkan room options start at ₹1,999 per night (Non-AC) and ₹2,499 per night (AC), subject to seasonal availability and confirmation.",
    seoTitle: "Konkan Homestay & Beach Resort Rooms (₹1,999/night) | SaiShree Tours",
    seoDescription:
      "Book Konkan homestays, hotels, and beach resorts with SaiShree Tours. Promotional rates: Non-AC Room ₹1,999/night & AC Room ₹2,499/night (subject to confirmation).",
    image: PACKAGE_IMAGES.konkanHomestayStays,
    imageAlt: "Traditional Konkani laterite-stone coastal homestay cottage surrounded by palms near the beach",
    imageWidth: 1200,
    imageHeight: 900,
    priceDisplay: "Non-AC ₹1,999 / night • AC ₹2,499 / night",
    priceNotes: "Promotional rates shown on Konkan poster. Availability and rates are subject to confirmation.",
    hasConfirmedPrice: true,
    destinationsCovered: [
      "Konkan Homestays",
      "Coastal Beach Resorts",
      "Family Hotels",
      "Non-AC Room (₹1,999/night)",
      "AC Room (₹2,499/night)",
    ],
    highlights: [
      "Non-AC Room promotional tariff: ₹1,999 per night",
      "AC Room promotional tariff: ₹2,499 per night",
      "Choice of coastal homestays, family hotels, and beach resorts",
      "Seamless cab + stay coordination across Diveagar, Devgad, Malvan & Tarkarli",
    ],
    inclusions: [
      "Room stay coordination (Non-AC / AC) — availability, meal plans, and seasonal rates are confirmed upon WhatsApp enquiry",
    ],
    accommodationInfo:
      "Promotional Konkan rates: Non-AC Room at ₹1,999 per night and AC Room at ₹2,499 per night. Availability and final rates are subject to confirmation.",
    gallery: [
      {
        src: PACKAGE_IMAGES.konkanHomestayStays,
        alt: "Konkan coastal homestay cottage near sandy shore",
        caption: "Konkan Homestay & Cottage Stays",
        width: 1200,
        height: 900,
      },
      {
        src: PACKAGE_IMAGES.galleryKonkanShore,
        alt: "Palm-lined Konkan bay at late afternoon",
        caption: "Steps From Serene Konkan Beaches",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/service-luxury-resort.jpg",
        alt: "Scenic hillside and coastal resort terrace",
        caption: "Resort & Villa Options",
        width: 1200,
        height: 800,
      },
    ],
    relatedSlugs: [
      "diveagar-harihareshwar-shrivardhan",
      "devgad-beaches-tour",
      "malvan-tarkarli-beach-tour",
    ],
  },
];

export const PACKAGE_CATEGORIES: Array<"All" | PackageCategory> = [
  "All",
  "Konkan Beach Tour Packages",
  "Maharashtra Hill Station Packages",
  "Rajasthan Holiday Packages",
  "Special Travel Services",
];
