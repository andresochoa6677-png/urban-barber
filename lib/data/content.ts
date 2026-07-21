import type {
  Barber,
  FaqItem,
  Feature,
  GalleryItem,
  PricingTier,
  Service,
  Stat,
  Testimonial,
} from "@/lib/types";

/**
 * All long-form section content lives here so sections stay presentational.
 * Swap these values (or fetch from a CMS) without touching component code.
 */

export const aboutContent = {
  eyebrow: "Our story",
  title: "A modern barbershop built on old-school discipline",
  paragraphs: [
    "Urban Barber was founded on a simple belief: a haircut should feel like a ritual, not a transaction. We pair classic barbering techniques with a modern, design-led space where every detail is considered.",
    "Our team trains continuously across fading, scissor work and straight-razor shaves, so whether you want a sharp skin fade or a timeless scissor cut, you are in the hands of specialists who care about the craft.",
  ],
  stats: [
    { id: "years", value: "12+", label: "Years behind the chair" },
    { id: "cuts", value: "48k", label: "Cuts delivered" },
    { id: "rating", value: "4.9", label: "Average rating" },
    { id: "barbers", value: "6", label: "Master barbers" },
  ] satisfies Stat[],
};

export const services: Service[] = [
  {
    id: "signature-cut",
    name: "Signature Cut",
    description:
      "A consultation, precision cut and styled finish tailored to your hair type and face shape.",
    duration: "45 min",
    startingPrice: "$45",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description:
      "Clean, blended fade from skin to length with crisp line work and a hot-towel finish.",
    duration: "50 min",
    startingPrice: "$50",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description:
      "Traditional straight-razor shave with hot towels, pre-shave oil and a soothing balm.",
    duration: "40 min",
    startingPrice: "$40",
  },
  {
    id: "beard-design",
    name: "Beard Design & Trim",
    description:
      "Shape, line and condition your beard to frame your face, finished with beard oil.",
    duration: "30 min",
    startingPrice: "$30",
  },
  {
    id: "father-son",
    name: "Father & Son",
    description:
      "Two cuts side by side. A relaxed appointment for kids twelve and under plus a parent.",
    duration: "60 min",
    startingPrice: "$70",
  },
  {
    id: "grey-blending",
    name: "Grey Blending",
    description:
      "Subtle colour to soften greys naturally, matched to your tone and finished with style.",
    duration: "55 min",
    startingPrice: "$55",
  },
];

export const features: Feature[] = [
  {
    id: "master-barbers",
    title: "Master barbers only",
    description:
      "Every barber on the floor has a minimum of five years of training before they touch a chair.",
  },
  {
    id: "premium-products",
    title: "Premium products",
    description:
      "We use professional-grade grooming products, never harsh chemicals, so your hair stays healthy.",
  },
  {
    id: "single-use-tools",
    title: "Hygiene-first",
    description:
      "Single-use blades, sanitised tools and fresh linens for every single client, every time.",
  },
  {
    id: "punctual",
    title: "Always on time",
    description:
      "We respect your schedule. Appointments run to the minute, so you are never left waiting.",
  },
  {
    id: "consultation",
    title: "Real consultations",
    description:
      "We talk through your style, lifestyle and maintenance before a single cut is made.",
  },
  {
    id: "loyalty",
    title: "Loyalty rewards",
    description:
      "Every tenth visit is on us. Earn your way to complimentary cuts and grooming upgrades.",
  },
];

export const barbers: Barber[] = [
  {
    id: "marcus-reed",
    name: "Marcus Reed",
    role: "Founder & Master Barber",
    bio: "Marcus opened Urban Barber after fifteen years cutting in London and New York. He specialises in classic scissor work and beard sculpting.",
    specialties: ["Classic cuts", "Beard sculpting", "Grey blending"],
  },
  {
    id: "elena-cruz",
    name: "Elena Cruz",
    role: "Senior Barber",
    bio: "Elena is known for razor-sharp skin fades and modern textured cuts. She mentors the team on blending and line work.",
    specialties: ["Skin fades", "Textured cuts", "Line work"],
  },
  {
    id: "james-okoro",
    name: "James Okoro",
    role: "Barber",
    bio: "James brings a background in editorial styling. He is the go-to for bold, contemporary looks and creative colour.",
    specialties: ["Modern styles", "Creative colour", "Styling"],
  },
  {
    id: "sofia-marchetti",
    name: "Sofia Marchetti",
    role: "Barber",
    bio: "Sofia focuses on straight-razor shaves and traditional grooming rituals, with a calm, precise hand.",
    specialties: ["Hot towel shaves", "Traditional grooming", "Detail work"],
  },
];

export const gallery: GalleryItem[] = [
  {
    id: "skin-fade-detail",
    title: "Low skin fade",
    caption: "Crisp blend with sharp line work",
    aspect: "aspect-[4/5]",
    gradient: "from-[#3a3026] via-[#1a1714] to-black",
  },
  {
    id: "classic-scissor",
    title: "Classic scissor cut",
    caption: "Timeless length and texture",
    aspect: "aspect-square",
    gradient: "from-[#4a3826] via-[#241c14] to-black",
  },
  {
    id: "beard-shape",
    title: "Beard sculpt",
    caption: "Defined lines, conditioned finish",
    aspect: "aspect-square",
    gradient: "from-[#2a2620] via-[#161310] to-black",
  },
  {
    id: "razor-shave",
    title: "Straight-razor shave",
    caption: "Hot towel and a clean pass",
    aspect: "aspect-[4/5]",
    gradient: "from-[#3d2c1d] via-[#1c150f] to-black",
  },
  {
    id: "textured-crop",
    title: "Textured crop",
    caption: "Modern shape with movement",
    aspect: "aspect-square",
    gradient: "from-[#33291f] via-[#171310] to-black",
  },
  {
    id: "shop-interior",
    title: "The floor",
    caption: "Our design-led grooming space",
    aspect: "aspect-square",
    gradient: "from-[#4a3826] via-[#221a13] to-black",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "david-l",
    quote:
      "Best fade I have had in a decade. Marcus actually listened to what I wanted and the line work was perfect. I will not go anywhere else.",
    author: "David L.",
    role: "Regular since 2019",
    rating: 5,
  },
  {
    id: "omar-k",
    quote:
      "The hot towel shave is a proper ritual. Calm, precise, and the shop itself feels like a proper escape from the city.",
    author: "Omar K.",
    role: "Monthly client",
    rating: 5,
  },
  {
    id: "theo-r",
    quote:
      "Elena nails a skin fade every single time. Booking is effortless and they actually run on schedule. Highly recommend.",
    author: "Theo R.",
    role: "New client",
    rating: 5,
  },
  {
    id: "ana-m",
    quote:
      "Booked my partner in for his wedding cut and shave. The result was flawless and the whole experience felt premium.",
    author: "Ana M.",
    role: "Groom party",
    rating: 5,
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: "essentials",
    name: "Essentials",
    description: "The everyday cut, done right.",
    price: "$45",
    period: "per visit",
    features: [
      "Consultation",
      "Precision cut & style",
      "Hot-towel finish",
      "Neck shave",
    ],
    featured: false,
  },
  {
    id: "signature",
    name: "Signature",
    description: "Cut and grooming, combined.",
    price: "$85",
    period: "per visit",
    features: [
      "Everything in Essentials",
      "Beard design & trim",
      "Straight-razor detailing",
      "Scalp treatment",
      "Style product to take home",
    ],
    featured: true,
  },
  {
    id: "ritual",
    name: "The Ritual",
    description: "The full Urban Barber experience.",
    price: "$130",
    period: "per visit",
    features: [
      "Everything in Signature",
      "Hot towel shave",
      "Grey blending",
      "Eyebrow tidy",
      "Complimentary drink",
    ],
    featured: false,
  },
];

export const faqs: FaqItem[] = [
  {
    id: "walk-ins",
    question: "Do you take walk-ins?",
    answer:
      "We do, but appointments take priority. To guarantee a time and your preferred barber, we recommend booking online through our booking platform.",
  },
  {
    id: "cancel",
    question: "What is your cancellation policy?",
    answer:
      "You can reschedule or cancel free of charge up to twelve hours before your appointment. Later changes may incur a 50% fee, as the slot can no longer be filled.",
  },
  {
    id: "first-visit",
    question: "What should I expect on my first visit?",
    answer:
      "We start with a short consultation to understand your style, hair type and how much maintenance you want. From there your barber will tailor the cut or service to you.",
  },
  {
    id: "products",
    question: "Do you sell the products you use?",
    answer:
      "Yes. We stock a curated range of professional grooming products, from pomades to beard oils, so you can recreate your style at home.",
  },
  {
    id: "kids",
    question: "Do you cut children's hair?",
    answer:
      "Absolutely. Our Father & Son service is designed for kids twelve and under, and we welcome younger clients for any standard cut.",
  },
  {
    id: "gift",
    question: "Can I buy a gift card?",
    answer:
      "Gift cards are available in any amount and never expire. Ask the front desk or buy one through our booking platform.",
  },
];
