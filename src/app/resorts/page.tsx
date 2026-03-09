"use client";

import { useState } from "react";
import { ResortCard } from "@/components/resort/ResortCard";
import { resorts } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { setLocation, setMaxPrice, setMinRating } from "@/lib/features/resortFiltersSlice";

const pageSize = 6;

export default function ResortsPage() {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.resortFilters);
  const filtered = resorts.filter((item) => {
    const byLocation = filters.location === "All" || item.location.includes(filters.location);
    const byPrice = item.priceFrom <= filters.maxPrice;
    const byRating = item.rating >= filters.minRating;
    return byLocation && byPrice && byRating;
  });

  const locations = ["All", ...new Set(resorts.map((resort) => resort.location.split(",")[0]))];
  const visibleItems = filtered.slice(0, visibleCount);

  return (
    <section className="container py-12">
      <h1 className="text-3xl font-semibold md:text-4xl">Explore Resorts</h1>
      <p className="mt-2 text-slate-600">Find your ideal stay by budget, location, and rating.</p>

      <div className="mt-6 grid gap-4 rounded-2xl border bg-white p-4 md:grid-cols-3">
        <select
          className="h-10 rounded-md border border-input bg-white px-3 text-sm"
          value={filters.location}
          onChange={(e) => dispatch(setLocation(e.target.value))}
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          className="h-10 rounded-md border border-input bg-white px-3 text-sm"
          value={filters.maxPrice}
          onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
        >
          {[150, 250, 350, 500].map((price) => (
            <option key={price} value={price}>
              Up to ${price}
            </option>
          ))}
        </select>

        <select
          className="h-10 rounded-md border border-input bg-white px-3 text-sm"
          value={filters.minRating}
          onChange={(e) => dispatch(setMinRating(Number(e.target.value)))}
        >
          {[0, 4, 4.5, 4.8].map((rating) => (
            <option key={rating} value={rating}>
              {rating === 0 ? "Any Rating" : `${rating}+ Stars`}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((resort) => (
          <ResortCard key={resort.id} resort={resort} />
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="mt-8 flex justify-center">
          <Button variant="secondary" onClick={() => setVisibleCount((v) => v + pageSize)}>
            Load More
          </Button>
        </div>
      )}
    </section>
  );
}
