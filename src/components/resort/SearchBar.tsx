"use client";

import { useState } from "react";
import Link from "next/link";
import { Outfit } from "next/font/google";
import { Button } from "@/components/ui/Button";
import { DatePickerField } from "@/components/ui/DatePickerField";
import { GuestSelector } from "@/components/ui/GuestSelector";
import { cn } from "@/lib/utils";

const searchFont = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"] });

type SearchBarProps = {
  className?: string;
};

export function SearchBar({ className }: SearchBarProps) {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(new Date(Date.now() + 86400000));
  const [guests, setGuests] = useState({ adults: 1, children: 0, rooms: 1 });

  return (
    <form
      className={cn(
        `${searchFont.className} search-glass animate-search-fade relative z-[90] grid gap-2.5 rounded-[1.75rem] border border-white/20 bg-[#0b0440]/88 p-3 text-white shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]`,
        className
      )}
    >
      <div className="relative z-40">
        <DatePickerField selected={startDate} onChange={(date) => setStartDate(date)} minDate={new Date()} ariaLabel="Check in" />
      </div>

      <div className="relative z-40">
        <DatePickerField selected={endDate} onChange={(date) => setEndDate(date)} minDate={startDate ?? new Date()} ariaLabel="Check out" />
      </div>

      <div className="relative z-50">
        <GuestSelector
          adults={guests.adults}
          children={guests.children}
          rooms={guests.rooms}
          onChange={setGuests}
        />
      </div>

      <Button asChild className="relative z-10 h-12 rounded-full bg-white px-9 text-[0.95rem] font-bold uppercase tracking-[0.08em] text-slate-900 transition hover:scale-[1.02] hover:bg-slate-100 sm:col-span-2 xl:col-span-1">
        <Link href="/booking">BOOK NOW</Link>
      </Button>
    </form>
  );
}
