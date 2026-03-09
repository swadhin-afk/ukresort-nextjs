"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Playfair_Display, Manrope, Cormorant_Garamond } from "next/font/google";

import waterPark from "@/assets/home-imgs/Water-Park-1.jpg";
import eventVenue from "@/assets/home-imgs/wedding1.jpg";
import kidsPlay from "@/assets/home-imgs/kids6.JPG";
import barArea from "@/assets/home-imgs/restaurant2.jpg";

type Experience = {
  title: string;
  subtitle: string;
  image: StaticImageData;
};

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Manrope({ subsets: ["latin"], weight: ["500", "600", "700"] });

const experiences: Experience[] = [
  {
    title: "Water Park",
    subtitle: "Splash Into Unlimited Fun",
    image: waterPark
  },
  {
    title: "Event Venue",
    subtitle: "Perfect for Grand Celebrations",
    image: eventVenue
  },
  {
    title: "Kid's Play Area",
    subtitle: "Adventure & Play for Kids",
    image: kidsPlay
  },
  {
    title: "Bar",
    subtitle: "Relaxed Evenings & Signature Drinks",
    image: barArea
  }
];

export function ExperiencesSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className={`${bodyFont.className} bg-[#eef0f4] py-16 md:py-20`}>
      <div className="container">
        <h2 className={`${headingFont.className} text-center text-3xl font-bold tracking-tight text-slate-900 md:text-5xl`}>
          Experiences That Elevate Your Getaway
        </h2>

        <div className="mt-10 flex h-[34rem] gap-5 overflow-hidden">
          {experiences.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={item.title}
                type="button"
                className={`group relative h-full min-w-0 overflow-hidden rounded-[2rem] transition-all duration-500 ease-out ${
                  isActive ? "flex-[3.6]" : "flex-[1]"
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-label={item.title}
              >
                <Image src={item.image} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                <div className={`absolute inset-0 ${isActive ? "bg-black/35" : "bg-black/28"}`} />

                {isActive ? (
                  <div className="absolute bottom-7 left-7 text-left text-white">
                    <p className="text-lg font-medium md:text-2xl">{item.subtitle}</p>
                    <h3 className={`${headingFont.className} mt-2 text-3xl font-semibold tracking-tight md:text-5xl`}>{item.title}</h3>
                  </div>
                ) : (
                  <h3 className={`${headingFont.className} absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-3xl font-semibold tracking-tight text-white md:text-4xl`}>
                    {item.title}
                  </h3>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
