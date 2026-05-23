"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  PropertyFilters,
  FilterState,
  filterProperties,
} from "@/components/properties/PropertyFilters";
import { PageTransition } from "@/components/providers/PageTransition";

function PropertiesContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    type: "all",
    category: "all",
    budget: "all",
  });

  useEffect(() => {
    const type = searchParams.get("type");
    const location = searchParams.get("location");
    const budget = searchParams.get("budget");
    setFilters((prev) => ({
      ...prev,
      type: type === "buy" ? "sale" : type || "all",
      search: location || "",
      budget: budget || "all",
    }));
  }, [searchParams]);

  const filtered = filterProperties(properties, filters);

  return (
    <PageTransition>
      <section className="pt-32 pb-20 section-padding bg-background min-h-screen">
        <div className="container mx-auto">
          <SectionHeading
            label="Our Portfolio"
            title="Explore Properties"
            description="Browse our curated collection of luxury residences and commercial spaces across Guwahati."
          />

          <PropertyFilters filters={filters} onChange={setFilters} />

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No properties match your criteria. Try adjusting your filters.
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-8">
                Showing {filtered.length} propert{filtered.length === 1 ? "y" : "ies"}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    index={index}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 flex items-center justify-center">Loading...</div>}>
      <PropertiesContent />
    </Suspense>
  );
}
