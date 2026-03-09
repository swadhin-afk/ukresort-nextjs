"use client";

import { useState } from "react";
import Image from "next/image";
import { Cormorant_Garamond, Manrope, Outfit } from "next/font/google";
import { Quote, Star } from "lucide-react";

import reviewBackground from "@/assets/home-imgs/review-background.jpg";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

type Testimonial = {
  id: string;
  name: string;
  timeAgo: string;
  rating: number;
  shortText: string;
  fullText: string;
};

const testimonials: Testimonial[] = [
  {
    id: "ajay",
    name: "Ajay Pandey",
    timeAgo: "1 month ago",
    rating: 4,
    shortText: "The resort's water park is beautifully located and well maintained. The place is very clean and enjoyable.",
    fullText: "The resort's water park is beautifully located and well maintained. The place is very clean and enjoyable. Staff behavior is helpful and the overall stay experience was excellent."
  },
  {
    id: "atul",
    name: "Atul Magar",
    timeAgo: "1 month ago",
    rating: 4,
    shortText: "We stayed for three days two nights, it was a very hospitable experience. The management and staff were very courteous.",
    fullText: "We stayed for three days two nights, it was a very hospitable experience. The management and staff were very courteous. Food quality and room comfort were also very good."
  },
  {
    id: "nair",
    name: "Nair Aravindakshan",
    timeAgo: "1 month ago",
    rating: 4,
    shortText: "This was my first visit to this hotel and the location is excellent with good access to nearby places.",
    fullText: "This was my first visit to this hotel and the location is excellent with good access to nearby places. The ambience was pleasant, staff were supportive, and check-in was smooth."
  }
];

function initials(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "G";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function TestimonialsSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <section className={`${bodyFont.className} relative overflow-hidden py-16 md:py-20`}>
      <Image src={reviewBackground} alt="Guest review background" fill className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(16,28,70,0.86),rgba(29,92,166,0.7))]" />

      <div className="container relative z-10">
        <div className="max-w-3xl text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Testimonials</p>
          <h2 className={`${headingFont.className} text-4xl font-semibold leading-tight md:text-5xl`}>
            Guest Testimonials
            <br />
            Stories From Happy Stays
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => {
            const isExpanded = expanded[item.id] ?? false;
            return (
              <article key={item.id} className="rounded-3xl border border-white/35 bg-white/88 p-6 text-slate-700 shadow-[0_24px_55px_-36px_rgba(0,0,0,0.75)] backdrop-blur">
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-blue-500" />
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className={`h-5 w-5 ${idx < item.rating ? "fill-yellow-400 text-yellow-400" : "text-yellow-400"}`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-7 text-base leading-relaxed text-slate-700 md:text-[1.01rem]">
                  {isExpanded ? item.fullText : item.shortText}{" "}
                  <button
                    type="button"
                    className="font-semibold text-slate-900"
                    onClick={() => setExpanded((prev) => ({ ...prev, [item.id]: !isExpanded }))}
                  >
                    {isExpanded ? "View less" : "View more"}
                  </button>
                </p>

                <div className="mt-6 border-t border-slate-300 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 text-sm font-bold text-slate-700">
                      {initials(item.name)}
                    </span>
                    <div>
                      <p className={`${headingFont.className} text-2xl font-semibold text-slate-900 md:text-3xl`}>{item.name}</p>
                      <p className="text-sm text-slate-600 md:text-[0.95rem]">{item.timeAgo}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
