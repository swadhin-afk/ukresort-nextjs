"use client";

import { useEffect, useRef, useState } from "react";
import { SearchBar } from "@/components/resort/SearchBar";
import { cn } from "@/lib/utils";

type StickySearchBarProps = {
  className?: string;
  stickyTopClass?: string;
  triggerId?: string;
};

export function StickySearchBar({ className, stickyTopClass = "top-20", triggerId }: StickySearchBarProps) {
  const [isPinned, setIsPinned] = useState(false);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);

  const observerTargetRef = useRef<HTMLDivElement | null>(null);
  const barContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = triggerId ? document.getElementById(triggerId) : observerTargetRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPinned(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = barContainerRef.current;
    if (!element) return;

    const updateHeight = () => setPlaceholderHeight(element.getBoundingClientRect().height);
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(element);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div className={cn(className)}>
      <div className="lg:hidden">
        <SearchBar
          className="rounded-2xl border border-white/20 bg-[#0b0440]/88 p-3 shadow-[0_12px_28px_rgba(2,6,23,0.35)]"
        />
      </div>

      <div className="relative hidden lg:block">
        {!triggerId ? <div ref={observerTargetRef} aria-hidden className="absolute -top-1 h-px w-px" /> : null}

        <div
          ref={barContainerRef}
          className={cn(
            "transition-all duration-300 ease-out",
            isPinned
              ? `fixed inset-x-0 z-[80] w-full ${stickyTopClass}`
              : "relative"
          )}
        >
          <SearchBar
            className={cn(
              isPinned
                ? "rounded-none border-x-0 border-y border-white/15 bg-[#0b0440]/95 px-4 py-2 shadow-[0_10px_26px_rgba(2,6,23,0.45)] md:px-8"
                : ""
            )}
          />
        </div>

        {isPinned ? <div aria-hidden style={{ height: placeholderHeight }} /> : null}
      </div>
    </div>
  );
}


