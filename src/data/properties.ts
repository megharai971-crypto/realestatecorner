export type PropertyType = "sale" | "rent" | "commercial";
export type PropertyCategory =
  | "villa"
  | "apartment"
  | "penthouse"
  | "office"
  | "retail"
  | "rental";

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  priceType: "sale" | "rent";
  location: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: PropertyType;
  category: PropertyCategory;
  featured: boolean;
  images: string[];
  amenities: string[];
  yearBuilt?: number;
  parking?: number;
}

export const properties: Property[] = [
  {
    id: "1",
    slug: "luxury-villa-guwahati",
    title: "Luxury Villa in Guwahati",
    description:
      "An exquisite 4BHK villa with panoramic Brahmaputra views, private garden, and premium finishes throughout.",
    longDescription:
      "Discover refined living in this architect-designed villa nestled in one of Guwahati's most prestigious neighbourhoods. Floor-to-ceiling windows frame sweeping river views, while Italian marble flooring, a modular gourmet kitchen, and smart-home automation elevate everyday comfort. The landscaped garden includes a covered patio ideal for entertaining, and the master suite features a walk-in wardrobe and spa-inspired ensuite. Perfect for discerning families seeking privacy, prestige, and proximity to elite schools and commercial hubs.",
    price: 28500000,
    priceType: "sale",
    location: "Kahilipara, Guwahati",
    address: "Kahilipara, Guwahati, Assam 781019",
    bedrooms: 4,
    bathrooms: 4,
    area: 4200,
    type: "sale",
    category: "villa",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
    amenities: [
      "Private Garden",
      "Smart Home",
      "Modular Kitchen",
      "24/7 Security",
      "Power Backup",
      "River View",
    ],
    yearBuilt: 2022,
    parking: 3,
  },
  {
    id: "2",
    slug: "premium-apartment-sixmile",
    title: "Premium Apartment — Six Mile",
    description:
      "Sophisticated 3BHK residence in a gated high-rise with clubhouse, gym, and concierge services.",
    longDescription:
      "This premium apartment redefines urban luxury in Six Mile. Open-plan living flows seamlessly onto a wraparound balcony with city skyline views. Premium fixtures, engineered wood flooring, and designer lighting create an atmosphere of understated elegance. Residents enjoy access to a rooftop infinity pool, fully equipped fitness centre, landscaped gardens, and dedicated concierge. Located minutes from GS Road's finest dining and retail destinations.",
    price: 12500000,
    priceType: "sale",
    location: "Six Mile, Guwahati",
    address: "Six Mile, Guwahati, Assam 781022",
    bedrooms: 3,
    bathrooms: 3,
    area: 1850,
    type: "sale",
    category: "apartment",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    ],
    amenities: [
      "Clubhouse",
      "Swimming Pool",
      "Gym",
      "Concierge",
      "Covered Parking",
      "Children's Play Area",
    ],
    yearBuilt: 2021,
    parking: 2,
  },
  {
    id: "3",
    slug: "commercial-office-space-gs-road",
    title: "Commercial Office Space — GS Road",
    description:
      "Grade-A office space with modern infrastructure, high-speed connectivity, and prime visibility on GS Road.",
    longDescription:
      "Establish your business in this premium commercial office on Guwahati's most coveted business corridor. The space features raised flooring for cable management, central air conditioning, dedicated server room, and floor-to-ceiling glass for maximum natural light. Ideal for corporate headquarters, IT firms, or boutique consultancies. Building amenities include 24/7 security, multi-level parking, cafeteria, and conference facilities. Excellent connectivity to airport and railway station.",
    price: 45000000,
    priceType: "sale",
    location: "GS Road, Guwahati",
    address: "GS Road, Guwahati, Assam 781005",
    bedrooms: 0,
    bathrooms: 4,
    area: 5500,
    type: "commercial",
    category: "office",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811453-902cf0469b47?w=1200&q=80",
      "https://images.unsplash.com/photo-1604328698698-f4effc57f5f1?w=1200&q=80",
    ],
    amenities: [
      "Central AC",
      "High-Speed Internet",
      "Conference Room",
      "Reception",
      "Fire Safety",
      "Elevator Access",
    ],
    yearBuilt: 2020,
    parking: 10,
  },
  {
    id: "4",
    slug: "retail-showroom-fancy-bazar",
    title: "Retail Showroom — Fancy Bazar",
    description:
      "High-footfall retail showroom in Guwahati's busiest commercial district with excellent frontage.",
    longDescription:
      "Capitalise on Guwahati's retail boom with this strategically positioned showroom in Fancy Bazar. Double-height ceilings, expansive glass frontage, and modular display areas create an ideal environment for fashion, electronics, or lifestyle brands. The property includes a mezzanine level for storage or additional display, dedicated loading bay, and ample customer parking nearby. Strong footfall and established commercial ecosystem make this a compelling investment.",
    price: 32000000,
    priceType: "sale",
    location: "Fancy Bazar, Guwahati",
    address: "Fancy Bazar, Guwahati, Assam 781001",
    bedrooms: 0,
    bathrooms: 2,
    area: 3200,
    type: "commercial",
    category: "retail",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
      "https://images.unsplash.com/photo-1555529669-e69e7a0b1b1a?w=1200&q=80",
      "https://images.unsplash.com/photo-1604719312566-8912e9227c27?w=1200&q=80",
    ],
    amenities: [
      "Street Frontage",
      "Mezzanine",
      "Loading Bay",
      "Display Lighting",
      "Security System",
      "High Footfall",
    ],
    yearBuilt: 2018,
    parking: 4,
  },
  {
    id: "5",
    slug: "penthouse-beltola-heights",
    title: "Penthouse — Beltola Heights",
    description:
      "Ultra-luxury penthouse with private terrace, jacuzzi, and 360° views of Guwahati's skyline.",
    longDescription:
      "Occupying the entire top floor, this penthouse is the pinnacle of luxury living in Guwahati. A private elevator opens into a grand foyer leading to expansive living spaces adorned with imported stone, bespoke cabinetry, and designer fixtures. The wraparound terrace features an outdoor kitchen, jacuzzi, and landscaped garden — perfect for sunset gatherings. Four ensuite bedrooms, a home theatre, wine cellar, and dedicated staff quarters complete this extraordinary residence.",
    price: 52000000,
    priceType: "sale",
    location: "Beltola, Guwahati",
    address: "Beltola, Guwahati, Assam 781028",
    bedrooms: 4,
    bathrooms: 5,
    area: 5800,
    type: "sale",
    category: "penthouse",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b4243f5?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    ],
    amenities: [
      "Private Terrace",
      "Jacuzzi",
      "Home Theatre",
      "Wine Cellar",
      "Private Elevator",
      "Panoramic Views",
    ],
    yearBuilt: 2023,
    parking: 4,
  },
  {
    id: "6",
    slug: "rental-apartment-dispur",
    title: "Rental Apartment — Dispur",
    description:
      "Fully furnished 2BHK apartment near government offices, ideal for professionals and diplomats.",
    longDescription:
      "Move in immediately to this tastefully furnished 2BHK apartment in the heart of Dispur. Contemporary interiors feature premium appliances, high-speed Wi-Fi, and daily housekeeping available on request. Walking distance to secretariat offices, embassies, and premium dining. Flexible lease terms with utilities included. Managed by THE REAL ESTATE CORNER for a seamless, worry-free rental experience.",
    price: 45000,
    priceType: "rent",
    location: "Dispur, Guwahati",
    address: "Dispur, Guwahati, Assam 781006",
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    type: "rent",
    category: "rental",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c1d96?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448075-beb461a3f2b0?w=1200&q=80",
    ],
    amenities: [
      "Fully Furnished",
      "Wi-Fi Included",
      "Housekeeping",
      "Power Backup",
      "Gated Community",
      "Near Govt Offices",
    ],
    yearBuilt: 2019,
    parking: 1,
  },
];

export const companyInfo = {
  name: "THE REAL ESTATE CORNER",
  tagline: "Guwahati's Premier Real Estate Destination",
  address:
    "Oppo Sunvally Hospital, House No. 5, Purbanchal Path, Bormotoria, Guwahati, Assam 781006",
  phone: "+91 84866 07720",
  phoneLink: "918486607720",
  email: "info@therealestatecorner.in",
  whatsapp: "918486607720",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM | Sun: By Appointment",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.0!2d91.7898!3d26.1445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA4JzQwLjIiTiA5McKwNDcnMjMuMyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  stats: {
    propertiesSold: 450,
    happyClients: 1200,
    yearsExperience: 12,
    projectsManaged: 85,
  },
};

export const services = [
  {
    id: "buy",
    title: "Buy Property",
    description:
      "Discover handpicked residential and commercial properties matched to your lifestyle and investment goals.",
    icon: "Home",
  },
  {
    id: "sell",
    title: "Sell Property",
    description:
      "Maximise your property's value with strategic marketing, professional staging, and qualified buyer networks.",
    icon: "TrendingUp",
  },
  {
    id: "rent",
    title: "Rent Property",
    description:
      "Find premium rental homes and offices with verified listings, transparent terms, and end-to-end support.",
    icon: "Key",
  },
  {
    id: "commercial",
    title: "Commercial Spaces",
    description:
      "Office spaces, retail showrooms, and warehouses in Guwahati's prime business corridors.",
    icon: "Building2",
  },
  {
    id: "management",
    title: "Property Management",
    description:
      "Comprehensive tenant management, maintenance, and financial reporting for property owners.",
    icon: "Shield",
  },
  {
    id: "consulting",
    title: "Real Estate Consulting",
    description:
      "Expert market analysis, investment advisory, and legal guidance for informed decisions.",
    icon: "Briefcase",
  },
  {
    id: "project",
    title: "Project Management",
    description:
      "End-to-end oversight for development projects — from planning and permits to handover.",
    icon: "Hammer",
  },
];

export const testimonials = [
  {
    id: "1",
    name: "Rajesh Sharma",
    role: "Business Owner",
    rating: 5,
    text: "Amazing work and professional service. They helped us find the perfect commercial space on GS Road within two weeks.",
  },
  {
    id: "2",
    name: "Priya Das",
    role: "Home Buyer",
    rating: 5,
    text: "Very trustworthy and smooth experience. The team handled every detail from site visits to registration.",
  },
  {
    id: "3",
    name: "Ankit Baruah",
    role: "Investor",
    rating: 5,
    text: "Best real estate consultancy in Guwahati. Their market insights helped me make a confident investment decision.",
  },
  {
    id: "4",
    name: "Meghna Borthakur",
    role: "NRI Client",
    rating: 5,
    text: "Luxury-level customer handling and support. They managed everything remotely while I was abroad — impeccable service.",
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getSimilarProperties(
  currentId: string,
  category: PropertyCategory,
  limit = 3
): Property[] {
  return properties
    .filter((p) => p.id !== currentId && p.category === category)
    .slice(0, limit);
}
