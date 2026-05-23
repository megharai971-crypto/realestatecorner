"use client";

import { Property } from "@/data/properties";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { Reveal } from "@/components/shared/Reveal";

interface SimilarPropertiesProps {
  properties: Property[];
}

export function SimilarProperties({ properties }: SimilarPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <section className="mt-20 pt-16 border-t border-border">
      <Reveal>
        <h2 className="heading-section text-foreground mb-10">Similar Properties</h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>
    </section>
  );
}
