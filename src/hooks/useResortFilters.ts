"use client";

import { useMemo, useState } from "react";
import { Resort } from "@/types/resort";

type Filters = {
  location: string;
  maxPrice: number;
  minRating: number;
};

export function useResortFilters(items: Resort[]) {
  const [filters, setFilters] = useState<Filters>({
    location: "All",
    maxPrice: 500,
    minRating: 0
  });

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const byLocation = filters.location === "All" || item.location.includes(filters.location);
      const byPrice = item.priceFrom <= filters.maxPrice;
      const byRating = item.rating >= filters.minRating;
      return byLocation && byPrice && byRating;
    });
  }, [items, filters]);

  return { filters, setFilters, filtered };
}
