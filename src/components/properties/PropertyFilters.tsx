"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FilterState {
  search: string;
  type: string;
  category: string;
  budget: string;
}

interface PropertyFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export function PropertyFilters({ filters, onChange }: PropertyFiltersProps) {
  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="glass-card p-6 mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
          <Input
            placeholder="Search by title or location..."
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filters.type} onValueChange={(v) => update("type", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="rent">For Rent</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.category} onValueChange={(v) => update("category", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="penthouse">Penthouse</SelectItem>
            <SelectItem value="office">Office</SelectItem>
            <SelectItem value="retail">Retail</SelectItem>
            <SelectItem value="rental">Rental</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.budget} onValueChange={(v) => update("budget", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Budget" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Budget</SelectItem>
            <SelectItem value="under-50">Under ₹50 Lakh</SelectItem>
            <SelectItem value="50-1cr">₹50 L – ₹1 Cr</SelectItem>
            <SelectItem value="1-3cr">₹1 Cr – ₹3 Cr</SelectItem>
            <SelectItem value="3-5cr">₹3 Cr – ₹5 Cr</SelectItem>
            <SelectItem value="above-5">Above ₹5 Cr</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function filterProperties(
  properties: import("@/data/properties").Property[],
  filters: FilterState
) {
  return properties.filter((p) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !p.title.toLowerCase().includes(q) &&
        !p.location.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    if (filters.type && filters.type !== "all" && p.type !== filters.type) {
      return false;
    }
    if (filters.category && filters.category !== "all" && p.category !== filters.category) {
      return false;
    }
    if (filters.budget && filters.budget !== "all") {
      const price = p.price;
      switch (filters.budget) {
        case "under-50":
          if (price >= 5000000) return false;
          break;
        case "50-1cr":
          if (price < 5000000 || price > 10000000) return false;
          break;
        case "1-3cr":
          if (price < 10000000 || price > 30000000) return false;
          break;
        case "3-5cr":
          if (price < 30000000 || price > 50000000) return false;
          break;
        case "above-5":
          if (price <= 50000000) return false;
          break;
      }
    }
    return true;
  });
}
