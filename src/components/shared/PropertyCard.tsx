"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, ArrowUpRight } from "lucide-react";
import { Property } from "@/data/properties";
import { formatPrice, formatArea } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="glass-card overflow-hidden transition-all duration-500 hover:shadow-gold hover:-translate-y-2 hover:border-gold/30">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-gold text-charcoal-dark rounded-full">
                {property.type === "rent"
                  ? "For Rent"
                  : property.type === "commercial"
                    ? "Commercial"
                    : "For Sale"}
              </span>
            </div>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-charcoal-dark" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-2xl font-display font-semibold text-white">
                {formatPrice(property.price, property.priceType)}
              </p>
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-gold transition-colors line-clamp-1">
              {property.title}
            </h3>
            <p className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              {property.location}
            </p>
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
              {property.description}
            </p>

            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
              {property.bedrooms > 0 && (
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Bed className="w-4 h-4 text-gold" />
                  {property.bedrooms} Beds
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Bath className="w-4 h-4 text-gold" />
                  {property.bathrooms} Baths
                </span>
              )}
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Maximize className="w-4 h-4 text-gold" />
                {formatArea(property.area)}
              </span>
            </div>

            <Button
              variant="outline"
              className="w-full mt-5 group-hover:bg-gold group-hover:text-charcoal-dark group-hover:border-gold"
              tabIndex={-1}
            >
              View Details
            </Button>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
