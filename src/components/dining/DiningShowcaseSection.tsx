"use client";

import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import diningImageOne from "@/assets/home-imgs/restaurant2.jpg";
import diningImageTwo from "@/assets/home-imgs/restaurant3.jpg";
import diningImageThree from "@/assets/home-imgs/restaurant6.jpg";

const diningImages: StaticImageData[] = [diningImageOne, diningImageTwo, diningImageThree];
const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export function DiningShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % diningImages.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#f6f8fb_0%,#f2f4f7_100%)] py-16 md:py-24`}>
      <div className="container">
        <div className="mb-8 text-center md:mb-10">
          <h2 className={`${headingFont.className} text-5xl font-semibold leading-[0.95] text-slate-900 md:text-6xl`}>
            Dining
          </h2>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_35px_80px_-55px_rgba(15,23,42,0.45)] backdrop-blur-sm md:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.06fr]">
            <div>
              <div className="relative h-[20rem] overflow-hidden rounded-2xl border border-white md:h-[23rem]">
                {diningImages.map((img, index) => (
                  <Image
                    key={img.src}
                    src={img}
                    alt="Dining at UK's Resort"
                    fill
                    className={`object-cover transition-opacity duration-700 ${index === activeIndex ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.08),rgba(2,6,23,0.2))]" />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                {diningImages.map((img, index) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      activeIndex === index ? "w-8 bg-slate-900" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                    aria-label={`Show dining image ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4f5eb9]">Culinary Experience</p>
              <p className="mt-5 text-base leading-8 text-slate-700 md:text-[1.08rem] md:leading-9">
                No holiday can be complete without building up a ravenous appetite. UK&apos;s Resort offers plenty of
                tongue-tingling cuisines. We pride ourselves on our variety of cuisine that is as innovative as it is
                appetizing. You can opt for delicious Chinese, Mughlai, and Indian cuisine. The restaurant caters to
                the tastes of each guest, with a friendly professional team always ready to guide your dining
                experience from lunch to dinner.
              </p>

              <Link
                href="#"
                className="mt-7 inline-flex items-center rounded-full border border-slate-900 px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-slate-900 transition hover:bg-slate-900 hover:text-white"
              >
                Take A Virtual Tour
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
