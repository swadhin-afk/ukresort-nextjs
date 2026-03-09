"use client";

import { useMemo, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import img1 from "@/assets/home-imgs/pic1.jpeg";
import img2 from "@/assets/home-imgs/pic2.jpeg";
import img3 from "@/assets/home-imgs/pic3.jpeg";
import img4 from "@/assets/home-imgs/pic4.jpeg";
import img5 from "@/assets/home-imgs/pic5.jpeg";
import img6 from "@/assets/home-imgs/pic6.jpeg";
import img7 from "@/assets/home-imgs/pic7.jpeg";
import img8 from "@/assets/home-imgs/pic8.jpeg";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

const galleryImages: StaticImageData[] = [img1, img2, img3, img4, img5, img6, img7, img8];

export function GalleryShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = galleryImages.length;

  const activeImage = useMemo(
    () => (activeIndex === null ? null : galleryImages[activeIndex]),
    [activeIndex]
  );

  const showPrev = () => setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
  const showNext = () => setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % total));

  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#f5f7fb_0%,#eff3f7_100%)] py-16 md:py-20`}>
      <div className="container">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#3d4dc0]">Gallery</p>
          <div className="mt-3 flex items-center justify-center gap-5">
            <span className="h-px w-14 bg-[#2b245a]" />
            <h2 className={`${headingFont.className} text-5xl font-semibold leading-[0.98] text-slate-900 md:text-6xl`}>
              Explore the Beauty of Our Spaces
            </h2>
            <span className="h-px w-14 bg-[#2b245a]" />
          </div>
          <p className="mx-auto mt-6 max-w-5xl text-lg leading-9 text-slate-700">
            Every image tells a story of calm mornings, scenic views, beautifully designed spaces, and gentle comfort.
            Our gallery invites you to feel the resort experience.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((img, index) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative h-56 overflow-hidden rounded-2xl border border-white/80 text-left shadow-[0_18px_45px_-35px_rgba(15,23,42,0.7)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_-30px_rgba(15,23,42,0.75)]"
              aria-label={`Open gallery image ${index + 1}`}
            >
              <Image
                src={img}
                alt={`UK's Resort gallery image ${index + 1}`}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(2,6,23,0.2))] opacity-0 transition duration-300 group-hover:opacity-100" />
              <span className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-slate-900 shadow-lg">
                  <Plus className="h-6 w-6" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeImage ? (
        <div className="fixed inset-0 z-[120] bg-black/75 p-3 backdrop-blur-[2px] md:p-6">
          <div className="relative mx-auto flex h-full max-w-[1240px] items-center justify-center">
            <div className="relative flex h-[82vh] w-full items-center justify-center rounded-2xl border border-white/15 bg-black/35 p-2 md:p-3">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-black/30">
                <Image src={activeImage} alt="Gallery full preview" fill className="object-contain" />
              </div>

              <button
                type="button"
                onClick={showPrev}
                className="absolute left-3 z-20 rounded-full border border-white/25 bg-black/35 p-2 text-white hover:bg-black/55 md:left-5"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="absolute right-3 z-20 rounded-full border border-white/25 bg-black/35 p-2 text-white hover:bg-black/55 md:right-5"
                aria-label="Next image"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 z-20 rounded-full border border-white/25 bg-black/35 p-2 text-white hover:bg-black/55 md:right-5 md:top-5"
              aria-label="Close gallery preview"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
