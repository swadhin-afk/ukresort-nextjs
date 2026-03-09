"use client";

import DatePicker from "react-datepicker";
import { CalendarDays } from "lucide-react";

type DatePickerFieldProps = {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  minDate?: Date;
  placeholder?: string;
  ariaLabel?: string;
};

export function DatePickerField({
  selected,
  onChange,
  minDate,
  placeholder = "dd-mm-yyyy",
  ariaLabel
}: DatePickerFieldProps) {
  return (
    <div className="relative z-40 focus-within:z-[220]">
      <DatePicker
        selected={selected}
        onChange={onChange}
        minDate={minDate}
        showPopperArrow={false}
        dateFormat="dd-MM-yyyy"
        placeholderText={placeholder}
        onKeyDown={(e) => e.preventDefault()}
        onChangeRaw={(e) => e?.preventDefault()}
        wrapperClassName="w-full"
        className="h-12 w-full rounded-2xl border border-white/30 bg-white/95 pl-4 pr-12 text-base text-slate-700 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
        ariaLabelledBy={ariaLabel}
        popperClassName="search-datepicker-popper"
        calendarClassName="search-datepicker-calendar"
        popperPlacement="bottom-start"
      />
      <CalendarDays className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-600" />
    </div>
  );
}

