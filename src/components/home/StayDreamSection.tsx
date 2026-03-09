"use client";

import { useEffect, useMemo, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Playfair_Display, Manrope, Cormorant_Garamond } from "next/font/google";
import { ChevronLeft, ChevronRight, CircleCheckBig, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

import room1 from "@/assets/home-imgs/room1.jpg";
import deluxe1 from "@/assets/home-imgs/deluxe1.jpg";
import deluxe4 from "@/assets/home-imgs/deluxe4.jpg";
import superDeluxe from "@/assets/home-imgs/superdeluxe.jpg";
import roomImg1 from "@/assets/home-imgs/room-img1.jpg";
import slider2 from "@/assets/home-imgs/slider2.jpg";

type RoomCard = {
  id: string;
  title: string;
  price: string;
  images: StaticImageData[];
  description: string;
  features: string[];
};

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const roomCards: RoomCard[] = [
  {
    id: "deluxe",
    title: "Deluxe Room",
    price: "Rs 3,950/night",
    images: [room1, deluxe1, deluxe4],
    description: "Spacious rooms with private balconies overlooking lush gardens.",
    features: [
      "Free WiFi",
      "Swimming Pool",
      "Laundry",
      "Flat screen TV (features)",
      "Games",
      "Free water park passes",
      "ADLABS Imagica 8 km",
      "Dolavali Railway Station 3.5 km",
      "Khandala Ghat View Point 12.5 km",
      "Free Fitness Center Access",
      "Housekeeping",
      "Free Local Newspaper",
      "Air conditioning",
      "Free Hotel Parking"
    ]
  },
  {
    id: "super-deluxe",
    title: "Super Deluxe AC",
    price: "Rs 4,950/night",
    images: [superDeluxe, roomImg1, slider2],
    description: "Spacious rooms with private balconies overlooking lush gardens.",
    features: [
      "Free WiFi",
      "Swimming Pool",
      "Laundry",
      "Flat screen TV (features)",
      "Games",
      "Free water park passes",
      "ADLABS Imagica 8 km",
      "Dolavali Railway Station 3.5 km",
      "Khandala Ghat View Point 12.5 km",
      "Free Fitness Center Access",
      "Housekeeping",
      "Free Local Newspaper",
      "Air conditioning",
      "Free Hotel Parking"
    ]
  }
];

export function StayDreamSection() {
  const [currentIndex, setCurrentIndex] = useState<Record<string, number>>(() =>
    Object.fromEntries(roomCards.map((room) => [room.id, 0]))
  );

  const [showMore, setShowMore] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(roomCards.map((room) => [room.id, false]))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = { ...prev };
        for (const room of roomCards) {
          next[room.id] = ((next[room.id] ?? 0) + 1) % room.images.length;
        }
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const handlers = useMemo(
    () => ({
      prev: (room: RoomCard) => {
        setCurrentIndex((prev) => ({
          ...prev,
          [room.id]: ((prev[room.id] ?? 0) - 1 + room.images.length) % room.images.length
        }));
      },
      next: (room: RoomCard) => {
        setCurrentIndex((prev) => ({
          ...prev,
          [room.id]: ((prev[room.id] ?? 0) + 1) % room.images.length
        }));
      }
    }),
    []
  );

  return (
    <section className={`${bodyFont.className} bg-[radial-gradient(circle_at_top,_#f6f4ee_0%,_#eef1f5_45%,_#e8edf4_100%)] py-16 md:py-24`}>
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-800 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Signature Stays
          </div>
          <h2 className={`${headingFont.className} mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl`}>
            Stay Dream At UK&apos;s Resort
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-slate-700 md:text-lg">
            Choose from our carefully curated selection of rooms and suites, each designed to provide ultimate comfort and relaxation.
          </p>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {roomCards.map((room) => {
            const isExpanded = showMore[room.id] ?? false;
            const visibleFeatures = isExpanded ? room.features : room.features.slice(0, 5);
            const activeImage = room.images[currentIndex[room.id] ?? 0];

            return (
              <article
                key={room.id}
                className="overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/95 shadow-[0_22px_60px_-35px_rgba(15,23,42,0.45)] backdrop-blur"
              >
                <div className="relative h-72 md:h-96">
                  <Image src={activeImage} alt={room.title} fill className="object-cover transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent" />

                  <span className="absolute right-5 top-5 rounded-full border border-amber-200/60 bg-amber-500/90 px-5 py-2 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-lg">
                    {room.price}
                  </span>
                  <button
                    type="button"
                    className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/25 p-2 text-white backdrop-blur transition hover:bg-black/45"
                    aria-label="Previous room image"
                    onClick={() => handlers.prev(room)}
                  >
                    <ChevronLeft className="h-8 w-8" />
                  </button>

                  <button
                    type="button"
                    className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/25 p-2 text-white backdrop-blur transition hover:bg-black/45"
                    aria-label="Next room image"
                    onClick={() => handlers.next(room)}
                  >
                    <ChevronRight className="h-8 w-8" />
                  </button>

                  <div className="absolute bottom-5 right-5 flex items-center gap-1.5 rounded-full bg-black/30 p-2 backdrop-blur">
                    {room.images.map((_, index) => {
                      const isActive = index === (currentIndex[room.id] ?? 0);
                      return (
                        <span
                          key={`${room.id}-${index}`}
                          className={`h-1.5 rounded-full transition-all ${isActive ? "w-5 bg-white" : "w-1.5 bg-white/55"}`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="p-7 md:p-9">
                  <h3 className={`${headingFont.className} text-3xl font-bold tracking-tight text-slate-900 md:text-4xl`}>{room.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">{room.description}</p>

                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {visibleFeatures.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                        <CircleCheckBig className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span className="line-clamp-1">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
                    <button
                      type="button"
                      className="text-base font-semibold uppercase tracking-[0.14em] text-slate-700 transition hover:text-slate-900"
                      onClick={() => setShowMore((prev) => ({ ...prev, [room.id]: !isExpanded }))}
                    >
                      {isExpanded ? "View Less" : "View More"}
                    </button>

                    <Button asChild className="rounded-full bg-slate-900 px-8 py-5 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-lg">
                      <Link href="/booking">BOOK NOW</Link>
                    </Button>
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
