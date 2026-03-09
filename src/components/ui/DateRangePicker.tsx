"use client";

import { useMemo } from "react";
import DatePicker from "react-datepicker";
import { CalendarDays } from "lucide-react";

type DateRangePickerProps = {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (value: [Date | null, Date | null]) => void;
  minDate?: Date;
};

function formatDate(date: Date | null): string {
  if (!date) return "dd-mm-yyyy";
  return date.toLocaleDateString("en-GB").replace(/\//g, "-");
}

export function DateRangePicker({ startDate, endDate, onChange, minDate }: DateRangePickerProps) {
  const displayValue = useMemo(() => {
    const start = formatDate(startDate);
    const end = endDate ? formatDate(endDate) : "dd-mm-yyyy";
    return `${start}  ->  ${end}`;
  }, [startDate, endDate]);

  return (
    <div className="relative">
      <DatePicker
        selectsRange
        startDate={startDate}
        endDate={endDate}
        onChange={(dates) => onChange(dates)}
        minDate={minDate}
        monthsShown={2}
        dateFormat="dd-MM-yyyy"
        placeholderText="dd-mm-yyyy -> dd-mm-yyyy"
        wrapperClassName="w-full"
        className="h-16 w-full rounded-2xl border border-white/30 bg-white/95 pl-5 pr-12 text-lg text-slate-700 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
        popperPlacement="bottom-start"
      />
      <CalendarDays className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
      <span className="pointer-events-none absolute left-5 top-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Date Range
      </span>
      <span className="pointer-events-none absolute bottom-2 left-5 text-[10px] text-transparent">{displayValue}</span>
    </div>
  );
}
