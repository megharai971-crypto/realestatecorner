import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Calendar,
  Car,
  ArrowLeft,
  Check,
} from "lucide-react";
import {
  getPropertyBySlug,
  getSimilarProperties,
  properties,
  companyInfo,
} from "@/data/properties";
import { formatPrice, formatArea } from "@/lib/utils";
import { ImageLightbox } from "@/components/shared/ImageLightbox";
import { PropertyInquiryForm } from "@/components/properties/PropertyInquiryForm";
import { SimilarProperties } from "@/components/properties/SimilarProperties";
import { ScheduleVisitModal } from "@/components/modals/ScheduleVisitModal";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/providers/PageTransition";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const property = getPropertyBySlug(params.slug);
  if (!property) return { title: "Property Not Found" };

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      title: `${property.title} | ${companyInfo.name}`,
      description: property.description,
      images: [{ url: property.images[0], width: 1200, height: 630 }],
    },
  };
}

export default function PropertyDetailPage({ params }: PageProps) {
  const property = getPropertyBySlug(params.slug);
  if (!property) notFound();

  const similar = getSimilarProperties(property.id, property.category);

  const propertyJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `https://therealestatecorner.in/properties/${property.slug}`,
    image: property.images,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location,
      addressRegion: "Assam",
      addressCountry: "IN",
    },
    numberOfRooms: property.bedrooms || undefined,
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.area,
      unitCode: "FTK",
    },
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertyJsonLd) }}
      />

      <article className="pt-28 pb-20 section-padding bg-background min-h-screen">
        <div className="container mx-auto">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-gold/20 text-gold rounded-full mb-4">
                {property.type === "rent"
                  ? "For Rent"
                  : property.type === "commercial"
                    ? "Commercial"
                    : "For Sale"}
              </span>
              <h1 className="heading-section text-foreground">{property.title}</h1>
              <p className="flex items-center gap-2 mt-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-gold" />
                {property.location}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <p className="text-3xl md:text-4xl font-display font-semibold text-gold">
                {formatPrice(property.price, property.priceType)}
              </p>
              <ScheduleVisitModal
                trigger={<Button size="lg">Schedule Site Visit</Button>}
                propertyTitle={property.title}
              />
            </div>
          </div>

          <ImageLightbox images={property.images} alt={property.title} />

          <div className="grid lg:grid-cols-3 gap-10 mt-12">
            <div className="lg:col-span-2 space-y-10">
              <div className="flex flex-wrap gap-6 p-6 glass-card">
                {property.bedrooms > 0 && (
                  <div className="flex items-center gap-2">
                    <Bed className="w-5 h-5 text-gold" />
                    <span className="text-foreground">{property.bedrooms} Bedrooms</span>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="flex items-center gap-2">
                    <Bath className="w-5 h-5 text-gold" />
                    <span className="text-foreground">{property.bathrooms} Bathrooms</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Maximize className="w-5 h-5 text-gold" />
                  <span className="text-foreground">{formatArea(property.area)}</span>
                </div>
                {property.yearBuilt && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gold" />
                    <span className="text-foreground">Built {property.yearBuilt}</span>
                  </div>
                )}
                {property.parking && (
                  <div className="flex items-center gap-2">
                    <Car className="w-5 h-5 text-gold" />
                    <span className="text-foreground">{property.parking} Parking</span>
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {property.longDescription}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50"
                    >
                      <Check className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-sm text-foreground">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">Location</h2>
                <p className="text-muted-foreground mb-4">{property.address}</p>
                <div className="rounded-2xl overflow-hidden h-[350px] border border-border">
                  <iframe
                    src={companyInfo.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map - ${property.title}`}
                  />
                </div>
              </div>

              <SimilarProperties properties={similar} />
            </div>

            <div className="lg:col-span-1">
              <PropertyInquiryForm propertyTitle={property.title} />
            </div>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
