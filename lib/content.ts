import type { SiteContent } from "./types";

export const content: SiteContent = {
  business: {
    name: "Desert Nights Resort",
    tagline: "Oman's Only Luxury Desert Camp",
    description:
      "An intimate 5-star retreat sprawled across 10 acres of red-gold dunes in the Wahiba Sands, secluded 11 km into the vast isolation of the Omani desert.",
    longDescription: [
      "Desert Nights Resort is the only luxury desert camp in Oman — an ideal base for your Arabian Desert adventure, with spectacular craggy mountains in the distance, endless dunes, and crystalline wadis. Only a two-hour drive from Muscat, the camp is sprawled across 10 acres of silken sands.",
      "55 luxurious Bedouin-style tents and 6 private pool villas await those who seek the ultimate desert adventure. Retreat to your private tent with its surrounding expanse of sand and luxurious accommodation. Oman-styled cosy sit-outs, a bed under a linen canopy suffused with golden light, tiled rooms with tasteful Arabian furnishings, and an extravagant bathroom await you.",
      "Drift into magical nights and feast on traditional Omani fare in the flickering glow of the campfire. When you arrive, refresh yourself with cold towels, relax in the Omani-styled majlis, and enjoy fresh dates and Kahwah — traditional Arabic coffee — before making your way to your luxury abode in the desert.",
    ],
    phone: "+968 9281 8388",
    email: "reservations@desertnightscamp.com",
    address: "Desert Nights Resort, Al Wasil, Sultanate of Oman",
    region: "Wahiba Sands, Oman",
    coordinates: "22.1500° N, 58.4000° E",
    socialLinks: {
      instagram: "https://www.instagram.com/aitken_oman/",
      facebook: "https://www.facebook.com/ASHotelsOman",
      tripadvisor:
        "https://www.tripadvisor.com/Hotel_Review-g12878000-d1145473-Reviews-Desert_Nights_Resort-Bidiyah_Ash_Sharqiyah_Governorate.html",
    },
  },

  theme: {
    primaryColor: "#8B4513",
    secondaryColor: "#d98d28",
    accentColor: "#d4a017",
  },

  navLinks: [
    {
      label: "Rooms",
      href: "/services",
      children: [
        { label: "Deluxe Room", href: "/services#deluxe-room", sub: "From 169 sq ft" },
        { label: "Deluxe Villa", href: "/services#deluxe-villa", sub: "One bedroom" },
        { label: "Premier Villa", href: "/services#premier-villa", sub: "Premium suite" },
        { label: "Two Bedroom Villa", href: "/services#two-bedroom-villa", sub: "For families" },
        { label: "Pool Villa", href: "/services#pool-villa", sub: "Private pool" },
      ],
    },
    { label: "Offers", href: "/offers" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    slides: [
      {
        image: "/images/hero-1.jpg",
        label: "Wahiba Sands, Oman",
        headline: "Where the Dunes Rise to Meet the Sky",
        sub: "Desert Nights Resort — Oman's Only Luxury Desert Camp",
      },
      {
        image: "/images/hero-2.jpg",
        label: "Bedouin Luxury",
        headline: "55 Tented Suites in Red-Gold Sands",
        sub: "10 acres of seclusion, 11 km into the desert",
      },
      {
        image: "/images/hero-3.jpg",
        label: "Arabian Adventures",
        headline: "Drift Into Magical Desert Nights",
        sub: "Dune bashing, camel rides, and campfire feasts",
      },
      {
        image: "/images/hero-4.jpg",
        label: "Timeless Escape",
        headline: "A World of Unparalleled Comfort",
        sub: "Two hours from Muscat, a lifetime from the ordinary",
      },
    ],
    ctaPrimary: { label: "Explore Our Rooms", href: "/services" },
    ctaSecondary: { label: "View Offers", href: "/offers" },
  },

  services: {
    sectionLabel: "Accommodation",
    sectionTitle: "Rooms & Villas",
    sectionDescription:
      "Surrounded by endless sprawling red-gold dunes, each room opens to spectacular views of the Wahiba Sands. Bedouin-style tents with solid walls and graceful tented roofs, tasteful Arabian furnishings, and the fragrance of frankincense and myrrh.",
    items: [
      {
        name: "Deluxe Room",
        description:
          "Comfortable tented rooms with Omani-styled cosy sit-outs, a luxurious bed under a linen canopy, and tiled bathrooms with tasteful Arabian furnishings. Each unit opens to sweeping views of the golden-red desert.",
        image: "/images/room-deluxe-1.jpg",
        features: [
          "Air conditioned",
          "En-suite bathroom",
          "Personal refrigerator",
          "Hairdryer",
          "Hot & cold water",
          "Desert views",
        ],
        meta: { size: "169 sq ft", occupancy: "2 adults" },
      },
      {
        name: "Deluxe Villa",
        description:
          "A one-bedroom villa offering enhanced privacy and space, set among the dunes with a private sit-out area and elegant Arabian interiors. The perfect balance of desert adventure and refined comfort.",
        image: "/images/room-villa-1.jpg",
        features: [
          "King size bed",
          "Private sit-out",
          "Air conditioned",
          "Mini fridge",
          "WiFi",
          "In-room telephone",
        ],
        meta: { size: "One bedroom", occupancy: "2 adults + 1 child" },
      },
      {
        name: "Premier Villa",
        description:
          "Premium accommodation with generous living space, upscale furnishings, and panoramic dune views. Ideal for guests seeking an elevated desert experience with every comfort at hand.",
        image: "/images/room-villa-2.jpg",
        features: [
          "King size bed",
          "Spacious living area",
          "Premium amenities",
          "Air conditioned",
          "Cappuccino machine",
          "High-end toiletries",
        ],
        badge: "Premium",
        meta: { size: "Premium suite", occupancy: "2 adults" },
      },
      {
        name: "Two Bedroom Villa",
        description:
          "Generous family accommodation with two bedrooms, a shared living area, and ample space for families to enjoy the desert together. Direct access to the golden dunes from your private terrace.",
        image: "/images/room-deluxe-2.jpg",
        features: [
          "Two bedrooms",
          "Family living area",
          "Air conditioned",
          "En-suite bathrooms",
          "Mini fridge",
          "Desert views",
        ],
        meta: { size: "Family villa", occupancy: "4 adults + 2 children" },
      },
      {
        name: "Pool Villa",
        description:
          "The pinnacle of desert luxury — a private 7-by-3-metre pool, an outdoor cabana with seating, king-size bed, and cappuccino machine. Six exclusive villas set apart from the main camp for total seclusion.",
        image: "/images/pool-villa-new.jpg",
        features: [
          "Private 7×3m pool",
          "Outdoor cabana",
          "King size bed",
          "Cappuccino machine",
          "High-end amenities",
          "Fully air conditioned",
        ],
        badge: "Most Popular",
        meta: { size: "127 m²", occupancy: "2 adults" },
      },
    ],
  },

  offers: {
    sectionLabel: "Exclusive Offers",
    sectionTitle: "Crafted for the Discerning Traveller",
    items: [
      {
        title: "Book Direct — Save 38%",
        description:
          "Book directly through our website and save 38% off the standard room rate. Includes complimentary sunset dune drive and breakfast.",
        image: "/images/exterior-4.jpg",
        badge: "Best Value",
        tag: "38% Off",
        href: "/contact",
      },
      {
        title: "Desert Romance Package",
        description:
          "Private dinner on the dunes with a personal butler and chef, couples spa treatment at Sumor Spa, and a sunset camel ride — the ultimate desert honeymoon.",
        image: "/images/activities-1.jpg",
        badge: "Romantic Escape",
        tag: "All-Inclusive",
        href: "/contact",
      },
      {
        title: "Family Adventure",
        description:
          "Two-bedroom villa with complimentary dune bashing, sandboarding, quad biking, and camel rides for the whole family. Children under 6 stay free.",
        image: "/images/activities-3.jpg",
        badge: "Family",
        tag: "Kids Stay Free",
        href: "/contact",
      },
    ],
  },

  testimonials: {
    sectionLabel: "Guest Reviews",
    sectionTitle: "What Our Guests Say",
    items: [
      {
        quote:
          "We spent 1 night at Desert Nights and it was amazing. The staff are extremely friendly and helpful, the rooms are beautiful and clean, the food is good with a lot of variety, and the activities are very fun.",
        author: "Recent Guest",
        source: "TripAdvisor",
        rating: 5,
      },
      {
        quote:
          "This is the most comfortable room in which we have stayed in the desert. Air conditioning in the desert is a game changer!",
        author: "Claire H.",
        source: "Oman Wanderlust",
        rating: 5,
      },
      {
        quote:
          "I felt like in a 5-star accommodation in the middle of the desert. Each section of the staff offered us the most accommodating hospitality and every whim was considered and provided for.",
        author: "Verified Guest",
        source: "Booking.com",
        rating: 5,
      },
      {
        quote:
          "The location is absolutely stunning — right in the heart of the dunes, offering breathtaking views, especially during sunrise and sunset. The desert activities were definitely a highlight!",
        author: "Adventure Traveller",
        source: "TripAdvisor",
        rating: 5,
      },
      {
        quote:
          "The tented rooms are very well appointed, the bed is comfortable and sleep is easy as it is so quiet. Plentiful buffet meals and excellent customer service from friendly, experienced staff.",
        author: "Sarah M.",
        source: "TripAdvisor",
        rating: 4,
      },
    ],
  },

  gallery: {
    categories: ["All", "Rooms", "Dining", "Exterior", "Activities"],
    images: [
      { src: "/images/hero-1.jpg", alt: "Aerial view of desert camp at sunrise", category: "Exterior" },
      { src: "/images/hero-2.jpg", alt: "Bedouin-style tented suites among the dunes", category: "Exterior" },
      { src: "/images/room-deluxe-1.jpg", alt: "Deluxe room interior with Arabian furnishings", category: "Rooms" },
      { src: "/images/room-deluxe-2.jpg", alt: "Deluxe suite with colorful Omani décor", category: "Rooms" },
      { src: "/images/room-villa-1.jpg", alt: "Deluxe villa living area", category: "Rooms" },
      { src: "/images/room-villa-2.jpg", alt: "Premier villa bedroom with canopy", category: "Rooms" },
      { src: "/images/room-pool-1.jpg", alt: "Pool villa accommodation", category: "Rooms" },
      { src: "/images/pool-villa-new.jpg", alt: "Pool villa with private plunge pool", category: "Rooms" },
      { src: "/images/pool-area.jpg", alt: "Pool area surrounded by dunes", category: "Rooms" },
      { src: "/images/dining-1.jpg", alt: "Two Dune Restaurant buffet spread", category: "Dining" },
      { src: "/images/dining-2.jpg", alt: "Traditional Omani dining experience", category: "Dining" },
      { src: "/images/dining-3.jpg", alt: "Campfire dinner under the stars", category: "Dining" },
      { src: "/images/exterior-1.jpg", alt: "Resort entrance among golden dunes", category: "Exterior" },
      { src: "/images/exterior-2.jpg", alt: "Tented camp at golden hour", category: "Exterior" },
      { src: "/images/exterior-3.jpg", alt: "Desert landscape surrounding the resort", category: "Exterior" },
      { src: "/images/exterior-4.jpg", alt: "Panoramic dune view from the camp", category: "Exterior" },
      { src: "/images/exterior-5.jpg", alt: "Evening light over the Wahiba Sands", category: "Exterior" },
      { src: "/images/resort-aerial.jpg", alt: "Aerial view of the full resort", category: "Exterior" },
      { src: "/images/activities-1.jpg", alt: "Sunset camel ride on the dunes", category: "Activities" },
      { src: "/images/activities-2.jpg", alt: "Dune bashing in a 4x4", category: "Activities" },
      { src: "/images/activities-3.jpg", alt: "Sandboarding down red dunes", category: "Activities" },
      { src: "/images/activities-4.jpg", alt: "Quad biking adventure", category: "Activities" },
      { src: "/images/activities-5.jpg", alt: "Desert trekking through the sands", category: "Activities" },
      { src: "/images/activities-6.jpg", alt: "Stargazing from the desert camp", category: "Activities" },
    ],
  },

  about: {
    mission:
      "To share the raw beauty and ancient traditions of the Wahiba Sands through hospitality that is authentic, immersive, and unforgettable — the only luxury desert camp in Oman.",
    values: [
      {
        title: "Arabian Heritage",
        description:
          "Every detail reflects Omani tradition — from frankincense-scented rooms to Bedouin-styled architecture and Kahwah coffee served in the majlis.",
      },
      {
        title: "Desert Luxury",
        description:
          "Air-conditioned tented suites, private pools, and en-suite marble bathrooms — five-star comfort in the heart of the dunes.",
      },
      {
        title: "Adventure",
        description:
          "Dune bashing, camel rides at sunset, quad biking, sandboarding, and private dinners under the stars — experiences that stay with you.",
      },
      {
        title: "Warm Hospitality",
        description:
          "Our staff welcome you with cold towels, fresh dates, and genuine warmth. Every guest is treated as family in the desert.",
      },
    ],
    timeline: [
      { year: "2008", event: "Desert Nights Camp founded in the Wahiba Sands" },
      { year: "2015", event: "Expanded to 55 tented suites and 6 pool villas" },
      { year: "2020", event: "Rebranded as Desert Nights Resort under Aitken Spence Hotels" },
      { year: "2025", event: "Pool villas renovated with new outdoor cabanas and upgraded amenities" },
    ],
  },

  contact: {
    formFields: ["name", "email", "phone", "dates", "guests", "message"],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.5!2d58.4!3d22.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDA5JzAwLjAiTiA1OMKwMjQnMDAuMCJF!5e0!3m2!1sen!2som!4v1",
  },

  cta: {
    headline: "The Desert Is Calling",
    subheadline:
      "Book your escape to the Wahiba Sands — where red dunes meet Arabian luxury.",
    backgroundImage: "/images/gallery-header.jpg",
    ctaPrimary: { label: "Book Now", href: "/contact" },
    ctaSecondary: { label: "Explore Rooms", href: "/services" },
  },

  metadata: {
    title: "Desert Nights Resort | Luxury Desert Camp, Wahiba Sands, Oman",
    description:
      "Oman's only luxury desert camp. 55 Bedouin-style tented suites and pool villas in the heart of the Wahiba Sands, just 2 hours from Muscat.",
    ogImage: "/images/hero-1.jpg",
  },
};
