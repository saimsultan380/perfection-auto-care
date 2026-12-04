export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tag: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image: string;
  alt: string;
  interactionHint?: "hydrophobic" | "peel";
}

export interface WhyPacItem {
  number: string;
  title: string;
  desc: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  categoryKey: "ppf" | "ceramic" | "detailing";
  image: string;
  vehicle: string;
  description: string;
  tags: string[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  review: string;
  verified: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  isPlaceholder: boolean;
}

export const siteContent = {
  brand: {
    name: "Perfection Auto Care",
    shortName: "PAC",
    tagline: "Protect. Enhance. Drive Better.",
    studioBadge: "Islamabad's Premier Automotive Studio",
    address: "Plot No 214, I-10/3 Main Service Road Islamabad",
    shortArea: "I-10/3, Islamabad",
    phoneDisplay: "0322 5056398",
    phoneHref: "tel:+923225056398",
    whatsappNumber: "923225056398",
    whatsappUrl:
      "https://wa.me/923225056398?text=Hello%20Perfection%20Auto%20Care,%20I%20would%20like%20to%20book%20an%20appointment%20for%20my%20vehicle.",
    hours: "Monday to Saturday, 10:00 AM to 8:00 PM",
    mapUrl:
      "https://maps.google.com/?q=Perfection+Auto+Care+Plot+No+214+I-10/3+Main+Service+Road+Islamabad",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=33.6520,73.0360&hl=en&z=15&output=embed",
    coordinates: {
      latitude: 33.652,
      longitude: 73.036,
    },
    logos: {
      dark: "/brand/pac-logo-dark.png",
      light: "/brand/pac-logo-light.png",
    },
  },
  seo: {
    title: "Perfection Auto Care (PAC) | PPF, Ceramic Coating & Detailing Islamabad",
    description:
      "Perfection Auto Care (PAC) is Islamabad's premier automotive protection and detailing studio in I-10/3. Specializing in Paint Protection Film (PPF), Ceramic Coating, Detailing, Color Wraps, and Window Tinting. Call 0322 5056398.",
  },
  nav: [
    { label: "Why PAC", href: "#why-pac" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Work", href: "#work" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "I-10/3 Main Service Road, Islamabad",
    headlineLine1: "PERFECTION",
    headlineLine2: "AUTO CARE",
    tagline: "Protect. Enhance. Drive Better.",
    supporting:
      "Premium automotive protection, detailing and enhancement services at Plot No 214, I-10/3 Main Service Road Islamabad.",
    primaryCta: "Book Appointment",
    secondaryCta: "Call 0322 5056398",
    featuredImage: {
      src: "/images/pac-toyota-prado-ppf.jpg",
      alt: "Toyota Prado after Paint Protection Film installation outside Perfection Auto Care studio in I-10/3 Islamabad",
      vehicle: "Toyota Prado",
      service: "Paint Protection Film (PPF)",
    },
    stats: [
      { value: "1000+", label: "Car Models Served" },
      { value: "I-10/3", label: "Islamabad Studio" },
      { value: "100%", label: "Client Satisfaction" },
    ] satisfies StatItem[],
  },
  servicesSection: {
    eyebrow: "Protection & Finishing",
    title: "Five disciplines, one studio standard.",
    subtitle:
      "Automotive protection engineered to preserve factory paintwork and keep daily drivers looking newly finished.",
    items: [
      {
        id: "ppf",
        number: "01",
        title: "Paint Protection Film (PPF)",
        shortTitle: "Paint Protection Film",
        tag: "Shield Protection",
        shortDesc:
          "Advanced paint protection designed to help protect your vehicle's original finish.",
        fullDesc:
          "Our Paint Protection Film (PPF) uses optically clear, durable thermoplastic polyurethane (TPU) engineered to absorb impact from stone chips, gravel, road debris, and swirl marks. Heat-activated self-healing top coats clear minor surface scratches with warmth.",
        features: [
          "Stone chip & scratch resistance",
          "Heat-activated self-healing TPU",
          "Preserves factory paint & resale value",
          "Optical clarity & high gloss retention",
          "Hydrophobic stain-resistant topcoat",
        ],
        image: "/images/service-ppf.jpg",
        alt: "Technicians installing clear Paint Protection Film on a dark SUV hood at Perfection Auto Care",
        interactionHint: "peel",
      },
      {
        id: "ceramic",
        number: "02",
        title: "Ceramic Coating",
        shortTitle: "Ceramic Coating",
        tag: "Mirror Gloss",
        shortDesc:
          "Premium surface protection with enhanced gloss and easier maintenance.",
        fullDesc:
          "Perfection Auto Care applies industry-standard ceramic coatings, including McKee's 37 formulas, that bond chemically to your vehicle's clear coat. This creates a hard, hydrophobic barrier that deepens reflection, repels road grime, and shields against UV rays.",
        features: [
          "Deep glass-like mirror reflection",
          "Water & grime repellency",
          "UV & oxidation shielding",
          "Reduces need for frequent washes",
          "Multi-stage paint correction included",
        ],
        image: "/images/service-ceramic-coating.jpg",
        alt: "Ceramic coating application showing hydrophobic water beading next to mirror-gloss clear coat",
        interactionHint: "hydrophobic",
      },
      {
        id: "detailing",
        number: "03",
        title: "Car Detailing",
        shortTitle: "Car Detailing",
        tag: "Deep Restoration",
        shortDesc: "Professional interior and exterior vehicle care.",
        fullDesc:
          "Full-vehicle restoration covering exterior safe foam washes, clay-bar decontamination, and wheel-well cleansing alongside interior upholstery steam cleaning, leather conditioning, and cabin sanitization.",
        features: [
          "Exterior decontamination & iron removal",
          "Precision hand wash & clay treatment",
          "Interior steam cleaning & stain extraction",
          "Leather conditioning & matte dash care",
          "Engine bay detailing & rubber dressing",
        ],
        image: "/images/service-car-detailing.jpg",
        alt: "Deep exterior foam wash and wheel detailing on a vehicle inside the detailing bay",
      },
      {
        id: "wraps",
        number: "04",
        title: "Color Wraps",
        shortTitle: "Color Wraps",
        tag: "Aesthetic Styling",
        shortDesc:
          "Transform your vehicle's appearance with premium color wrap options.",
        fullDesc:
          "Automotive cast vinyl color wraps in stealth satin, deep metallic, gloss color shift, or contrasting roof and chrome-delete accents. Panels are wrapped cleanly with tucked edges to protect original paint underneath.",
        features: [
          "Complete color transformation",
          "Gloss, satin, matte & metallic finishes",
          "Protects original paint beneath the film",
          "Reversible without harming OEM clear coat",
          "Chrome delete & roof contrast accents",
        ],
        image: "/images/service-color-wraps.jpg",
        alt: "Technician shaping a satin vinyl color wrap with controlled heat inside the PAC studio",
      },
      {
        id: "tinting",
        number: "05",
        title: "Window Tinting",
        shortTitle: "Window Tinting",
        tag: "Solar Defense",
        shortDesc: "Enhance privacy, comfort and your vehicle's appearance.",
        fullDesc:
          "High-performance nano-ceramic window films suited to Islamabad's summer heat. Engineered for high infrared heat rejection, 99% UV blocking, glare reduction, and clear nighttime visibility.",
        features: [
          "High infrared (IR) heat rejection",
          "99% UV ray blockage for cabin protection",
          "Privacy & clean dark finish",
          "Non-metallic film with zero signal interference",
          "Single-piece precision heat shrinking",
        ],
        image: "/images/service-window-tinting.jpg",
        alt: "Nano-ceramic window tint film precision installation on vehicle glass",
      },
    ] satisfies ServiceItem[],
  },
  aboutSection: {
    eyebrow: "Why Perfection Auto Care",
    title: "Excellence in every detail.",
    lead: "At Perfection Auto Care, we believe every vehicle deserves exceptional attention. We provide premium automotive care solutions designed to protect, enhance and maintain your vehicle's appearance.",
    note: "Our focus is on professional workmanship, quality materials and customer satisfaction.",
    studioImage: {
      src: "/images/pac-mercedes-gwagon-ppf.jpg",
      alt: "Mercedes-Benz G-Wagon protected with FEYNLAB Premium Paint Protection Film at Perfection Auto Care Islamabad",
      caption: "Mercedes G-Wagon · FEYNLAB Premium PPF",
      instagramReelUrl: "https://www.instagram.com/reel/Da26wWNK1ng/",
    },
    pillars: [
      {
        number: "01",
        title: "Quality Materials",
        desc: "Self-healing TPU films including FEYNLAB Premium PPF and McKee's 37 ceramic compounds.",
      },
      {
        number: "02",
        title: "Professional Workmanship",
        desc: "Dedicated detailing facility in I-10/3 Islamabad staffed by technicians focused on clean surface prep.",
      },
      {
        number: "03",
        title: "Attention to Detail",
        desc: "Tight edge tucks, clean seams, and swirl-free clear coat preparation before any film or coating.",
      },
      {
        number: "04",
        title: "Customer Satisfaction",
        desc: "Honest guidance, transparent consultations, and aftercare advice tailored to how you drive.",
      },
    ] satisfies WhyPacItem[],
  },
  // Process steps synthesized strictly from the real service workflows described in the client's draft.
  // TODO: Confirm exact bay step naming and typical turnaround timeframes with Perfection Auto Care before publishing any duration claims.
  processSection: {
    eyebrow: "Studio Workflow",
    title: "How every finish is built.",
    subtitle:
      "Each vehicle moves through four controlled stages inside our I-10/3 detailing bay before handover.",
    steps: [
      {
        step: "01",
        title: "Inspection & Safe Wash",
        summary: "Surface audit & exterior decontamination",
        detail:
          "Every panel is inspected under studio lighting before undergoing foam washing, iron fallout removal, and clay-bar decontamination to strip bonded contaminants.",
      },
      {
        step: "02",
        title: "Paint Correction",
        summary: "Swirl removal & optical clarity prep",
        detail:
          "Multi-stage machine polishing refines the clear coat, removing micro-swirls and haze so films and ceramic layers bond to true gloss.",
      },
      {
        step: "03",
        title: "Precision Protection",
        summary: "TPU film wrapping, ceramic or tint fitment",
        detail:
          "Self-healing PPF, McKee's 37 ceramic coatings, cast vinyl wraps, or nano-ceramic tints are installed with tucked edges and minimal seams.",
      },
      {
        step: "04",
        title: "Final Check & Aftercare",
        summary: "Edge inspection & maintenance guidance",
        detail:
          "Every corner, badge, and seam is checked under controlled light before walkaround handover and clear wash-care guidance.",
      },
    ] satisfies ProcessStep[],
  },
  ppfReveal: {
    eyebrow: "PPF Protection Study",
    title: "Drag to peel back the film.",
    description:
      "Compare bare clear coat exposure against optically clear, self-healing TPU Paint Protection Film.",
    protectedImage: "/images/pac-jetour-t2-ppf-front.jpg",
    protectedAlt:
      "Jetour T2 front profile protected with self-healing TPU Paint Protection Film at Perfection Auto Care",
    // TODO: Replace the simulated bare-paint comparison filter with an authentic client before/after photo pair once captured in the studio.
    beforePlaceholderNote:
      "Simulated unprotected clear-coat preview (placeholder until client provides a pre-PPF studio photo)",
  },
  ceramicPanel: {
    eyebrow: "Hydrophobic Surface Behavior",
    title: "Move across the coated panel.",
    description:
      "Ceramic bonding raises surface tension so water beads tightly and sheds away from the clear coat.",
    image: "/images/service-ceramic-coating.jpg",
    alt: "Ceramic coated vehicle hood showing tight water beading and mirror reflection",
  },
  workSection: {
    eyebrow: "Studio Archive",
    title: "Vehicles finished in I-10/3.",
    subtitle:
      "Authentic photographs and studio walkaround captured outside Perfection Auto Care, Plot No 214, I-10/3 Main Service Road Islamabad.",
    featuredReel: {
      badge: "Studio Walkaround • Silent Reel",
      title: "Toyota Prado PPF & Detailing Walkaround",
      description:
        "Completed Paint Protection Film installation and gloss finishing on a Toyota Land Cruiser Prado outside our I-10/3 Islamabad bay.",
      videoSrc: "/videos/pac-toyota-prado-walkaround.mp4",
      posterSrc: "/images/pac-toyota-prado-ppf.jpg",
      highlights: [
        "Self-healing TPU film",
        "Hydrophobic mirror gloss",
        "Clean edge wrapping",
        "I-10/3 studio verified",
      ],
    },
    gallery: [
      {
        id: 1,
        title: "MG HS · High Gloss Ceramic Coating & PPF",
        category: "Ceramic Coating",
        categoryKey: "ceramic",
        image: "/images/pac-mg-hs-ceramic-coating.jpg",
        vehicle: "MG HS Luxury SUV",
        description:
          "Deep black mirror finish after paint correction and multi-layer ceramic coating at Perfection Auto Care, Plot No 214, I-10/3 Main Service Road Islamabad.",
        tags: ["Ceramic 9H", "Paint Correction", "Client Feature"],
      },
      {
        id: 2,
        title: "Jetour T2 · Front Paint Protection Film",
        category: "Paint Protection Film",
        categoryKey: "ppf",
        image: "/images/pac-jetour-t2-ppf-front.jpg",
        vehicle: "Jetour T2 4x4",
        description:
          "High-impact TPU Paint Protection Film installation shielding the front end from stone chips, road debris, and UV oxidation.",
        tags: ["Self-Healing TPU", "Front Shield", "PAC Studio"],
      },
      {
        id: 3,
        title: "Jetour T2 · Rear Profile & Edge Wrapping",
        category: "Paint Protection Film",
        categoryKey: "ppf",
        image: "/images/pac-jetour-t2-ppf-rear.jpg",
        vehicle: "Jetour T2 4x4",
        description:
          "Clean corner wrapping and seam tucking around rear pillars, spare wheel housing, and tailgate panels.",
        tags: ["Edge Wrapping", "Rear Guard", "Clean Seams"],
      },
      {
        id: 4,
        title: "Jaecoo SUV · Precision Surface Detailing",
        category: "Detailing & Styling",
        categoryKey: "detailing",
        image: "/images/pac-jaecoo-white-styling.jpg",
        vehicle: "Jaecoo Crossover",
        description:
          "White paint protection and gloss restoration with PAC plate bracket fitment.",
        tags: ["Gloss Enhancement", "Paint Cleansing", "Exterior Prep"],
      },
      {
        id: 5,
        title: "Hyundai Ioniq 5 · Paint Protection Film",
        category: "Paint Protection Film",
        categoryKey: "ppf",
        image: "/images/pac-hyundai-ioniq5-ppf.jpg",
        vehicle: "Hyundai Ioniq 5 EV",
        description:
          "Self-healing Paint Protection Film application for chip and scratch protection on matte-grey EV bodywork.",
        tags: ["Self-Healing PPF", "EV Protection", "PAC Studio"],
      },
      {
        id: 6,
        title: "BYD Atto 3 · Solar Window Tint & Rear Finish",
        category: "Detailing & Styling",
        categoryKey: "detailing",
        image: "/images/pac-byd-atto3-rear.jpg",
        vehicle: "BYD Atto 3 EV",
        description:
          "Heat-rejecting nano-ceramic window film installation paired with hydrophobic exterior protection.",
        tags: ["Ceramic Tint", "IR Rejection", "UV Block"],
      },
    ] satisfies GalleryItem[],
  },
  testimonialsSection: {
    eyebrow: "Client Experiences",
    title: "Words from vehicle owners.",
    items: [
      {
        id: 1,
        name: "Abdul Rehman",
        vehicle: "MG HS • Paint Protection Film",
        rating: 5,
        review:
          "I got my HS PPF done at Perfection Auto Care, Islamabad, and I'm very satisfied with their service and guidance. Special thanks to Umer Bhai for his excellent guidance and friendly attitude. Highly recommended!",
        verified: true,
      },
      {
        id: 2,
        name: "Mansoor Ali",
        vehicle: "Vehicle Paint Restoration & Detailing",
        rating: 5,
        review:
          "Umer is a very professional person. He knows his skill and trade. They restored my car to its original state. I will definitely revisit them.",
        verified: true,
      },
    ] satisfies TestimonialItem[],
  },
  // Note: No FAQ exists in the client's source draft, so the FAQ section is intentionally omitted per brief.
  contactSection: {
    eyebrow: "Studio Location & Booking",
    title: "Your vehicle deserves perfection.",
    subtitle:
      "Visit Plot No 214, I-10/3 Main Service Road Islamabad or send your vehicle details directly to our WhatsApp desk.",
    formServiceOptions: [
      "Paint Protection Film (PPF)",
      "Ceramic Coating",
      "Car Detailing",
      "Color Wraps",
      "Window Tinting",
      "Full Restoration Package",
    ],
  },
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/perfection.auto.care/?hl=en",
      isPlaceholder: false,
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/p/Perfection-Auto-Care-100054566014006/",
      isPlaceholder: false,
    },
  ] satisfies SocialLink[],
  developer: {
    name: "Saim Sultan",
    url: "https://saim.mrwebsol.com",
    label: "saim.mrwebsol.com",
  },
  copyright: "© 2026 Perfection Auto Care. All Rights Reserved.",
} as const;
