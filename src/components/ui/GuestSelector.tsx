"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Minus, Plus, UserRound } from "lucide-react";

type GuestSelectorProps = {
  adults: number;
  children: number;
  rooms: number;
  onChange: (value: { adults: number; children: number; rooms: number }) => void;
};

type CounterRowProps = {
  label: string;
  subLabel?: string;
  value: number;
  min?: number;
  onMinus: () => void;
  onPlus: () => void;
};

function CounterRow({ label, subLabel, value, min = 0, onMinus, onPlus }: CounterRowProps) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 py-2.5 last:border-b-0">
      <div>
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        {subLabel ? <p className="text-[10px] uppercase tracking-[0.08em] text-slate-500">{subLabel}</p> : null}
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          onClick={onMinus}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-5 text-center text-lg font-bold text-slate-700">{value}</span>
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:bg-slate-50"
          onClick={onPlus}
          aria-label={`Increase ${label}`}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function GuestSelector({ adults, children, rooms, onChange }: GuestSelectorProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const summary = `${adults} Adults, ${children} Children, ${rooms} Rooms`;

  return (
    <div ref={wrapperRef} className={`relative ${open ? "z-[220]" : "z-40"}`}>
      <button
        type="button"
        className="flex h-12 w-full items-center justify-between rounded-2xl border border-white/30 bg-white/95 px-4 text-base text-slate-700 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/30"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap">
          <UserRound className="h-5 w-5 text-slate-500" />
          <span className="truncate">{summary}</span>
        </span>
        {open ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+8px)] z-[230] w-[20rem] max-w-[90vw] rounded-xl border border-slate-200 bg-white p-2.5 text-sm shadow-2xl">
          <div className="max-h-[16.5rem] overflow-y-auto pr-1">
          <CounterRow
            label="Adults"
            value={adults}
            min={1}
            onMinus={() => onChange({ adults: Math.max(1, adults - 1), children, rooms })}
            onPlus={() => onChange({ adults: adults + 1, children, rooms })}
          />
          <CounterRow
            label="Children"
            value={children}
            onMinus={() => onChange({ adults, children: Math.max(0, children - 1), rooms })}
            onPlus={() => onChange({ adults, children: children + 1, rooms })}
          />
          <CounterRow
            label="Rooms"
            subLabel="Number of rooms"
            value={rooms}
            min={1}
            onMinus={() => onChange({ adults, children, rooms: Math.max(1, rooms - 1) })}
            onPlus={() => onChange({ adults, children, rooms: rooms + 1 })}
          />
          </div>
          <button
            type="button"
            className="mt-2 h-9 w-full rounded-lg bg-indigo-950 text-xs font-bold uppercase tracking-[0.12em] text-white"
            onClick={() => setOpen(false)}
          >
            DONE
          </button>
        </div>
      ) : null}
    </div>
  );
}

