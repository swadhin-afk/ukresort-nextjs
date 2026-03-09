"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";

import adlabsImagica from "@/assets/home-imgs/adlabs-imagica.jpg";
import lonavala from "@/assets/home-imgs/lonavala.jpg";
import gagangiri from "@/assets/home-imgs/gagangiri.jpg";
import vireshwarTemple from "@/assets/home-imgs/Shri Vireshwar Temple.png";
import zenithWaterfall from "@/assets/home-imgs/Zenith Waterfall.png";
import kapariWaterfall from "@/assets/home-imgs/Kapari Waterfall.png";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

type NearbyPlace = {
  id: string;
  title: string;
  distance: string;
  image: StaticImageData;
  shortText: string;
  fullText: string;
};

const nearbyPlaces: NearbyPlace[] = [
  {
    id: "imagica",
    title: "Adlabs Imagica",
    distance: "8 km away",
    image: adlabsImagica,
    shortText: "Adlabs Imagica is a theme park near the city of Khopoli on Mumbai-Pune expressway.",
    fullText: "Adlabs Imagica is a theme park near the city of Khopoli on Mumbai-Pune expressway. It features a water park, theme park, and snow park."
  },
  {
    id: "lonavala",
    title: "Lonavala and Khandala Hill Station",
    distance: "1 km away",
    image: lonavala,
    shortText: "Lonavala and the adjacent Khandala are beautiful, charming twin hill stations, 622 m. above sea level.",
    fullText: "Lonavala and the adjacent Khandala are beautiful, charming twin hill stations, 622 m. above sea level. They are situated in the Sahyadri ranges, popular for scenic valleys, waterfalls, and lush greenery."
  },
  {
    id: "gagangiri",
    title: "Shri Gagangiri Maharaj Ashram",
    distance: "64 km away",
    image: gagangiri,
    shortText: "Maharaj took samadhi on 4 February 2008 at his Khopoli Ashram.",
    fullText: "Maharaj took samadhi on 4 February 2008 at his Khopoli Ashram. The Ashram provides a peaceful atmosphere for meditation and is situated amidst nature."
  },
  {
    id: "vireshwar",
    title: "Shri Vireshwar Temple",
    distance: "6 km away",
    image: vireshwarTemple,
    shortText: "Shri Vireshwar Temple is an ancient and revered Lord Shiva temple located amidst serene natural surroundings in Khopoli.",
    fullText: "Shri Vireshwar Temple is an ancient and revered Lord Shiva temple located amidst serene natural surroundings in Khopoli. It is known for spiritual significance and calm ambience."
  },
  {
    id: "zenith",
    title: "Zenith Waterfall",
    distance: "5 km away",
    image: zenithWaterfall,
    shortText: "Zenith Waterfall is a popular natural attraction near Khopoli, known for its cascading waters and lush green surroundings.",
    fullText: "Zenith Waterfall is a popular natural attraction near Khopoli, known for its cascading waters and lush green surroundings. It is a favorite spot for nature lovers, especially during monsoon."
  },
  {
    id: "kapari",
    title: "Kapari Waterfall",
    distance: "10 km away",
    image: kapariWaterfall,
    shortText: "Kapari Waterfall is a hidden gem nestled in the Western Ghats, offering breathtaking views and a tranquil environment.",
    fullText: "Kapari Waterfall is a hidden gem nestled in the Western Ghats, offering breathtaking views and a tranquil environment. The scenic landscape makes it ideal for short nature getaways."
  }
];

export function NearbyPlacesSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <section className={`${bodyFont.className} bg-[#eef1f5] py-16 md:py-20`}>
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={`${headingFont.className} text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl`}>Nearby Places</h2>
          <p className="mt-2 text-base text-slate-600 md:text-lg">Discover attractions around you</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {nearbyPlaces.map((place) => {
            const isExpanded = expanded[place.id] ?? false;
            return (
              <article key={place.id} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_35px_-25px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-24px_rgba(15,23,42,0.45)]">
                <div className="relative h-64">
                  <Image src={place.image} alt={place.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                  <span className="absolute right-5 top-5 rounded-full bg-black/85 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-white">
                    {place.distance}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className={`${headingFont.className} text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-4xl`}>{place.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-700 md:text-[1.02rem]">
                    {isExpanded ? place.fullText : place.shortText}{" "}
                    <button
                      type="button"
                      className="font-semibold text-slate-900"
                      onClick={() => setExpanded((prev) => ({ ...prev, [place.id]: !isExpanded }))}
                    >
                      {isExpanded ? "View less" : "View more"}
                    </button>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
