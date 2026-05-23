import Link from "next/link";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

export function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured);

  return (
    <section id="properties" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-luxury-gradient opacity-50 pointer-events-none" />
      <div className="container mx-auto relative">
        <SectionHeading
          label="Portfolio"
          title="Featured Properties"
          description="Handpicked residences and commercial spaces representing the finest real estate Guwahati has to offer."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>

        <Reveal className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/properties">View All Properties</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
