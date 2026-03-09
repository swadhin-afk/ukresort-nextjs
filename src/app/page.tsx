import { StickySearchBar } from "@/components/resort/StickySearchBar";
import { AboutResortSection } from "@/components/home/AboutResortSection";
import { NearbyPlacesSection } from "@/components/home/NearbyPlacesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { StayDreamSection } from "@/components/home/StayDreamSection";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { LocationSection } from "@/components/home/LocationSection";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import Image from "next/image";

const heroHeadingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const heroBodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function HomePage() {
  return (
    <div className="bg-slate-100">
      <section id="home-hero" className="relative isolate z-30 min-h-[100svh] overflow-visible">
        <Image
          src="/home-imgs/1.avif"
          alt="UK's Resort hero backdrop"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(3,8,20,0.62),rgba(3,8,20,0.5))]" />
        <div className={`${heroBodyFont.className} container flex min-h-[100svh] flex-col items-center justify-center pt-24 pb-10 text-center text-white md:pt-28`}>
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.36em] text-white/85 md:mb-5">UK&apos;s Resort, Khopoli</p>
          <h1 className={`${heroHeadingFont.className} max-w-5xl text-[2.55rem] font-semibold leading-[0.98] tracking-[-0.012em] md:text-[4.85rem]`}>
            A Perfect Escape in the Heart of Nature
          </h1>
          <div className="mt-10 w-full">
            <StickySearchBar triggerId="home-hero-end-trigger" />
          </div>
        </div>
        <div id="home-hero-end-trigger" aria-hidden className="absolute bottom-0 h-px w-px" />
      </section>

      <AboutResortSection />
      
      <StayDreamSection />
      <ExperiencesSection />
      <NearbyPlacesSection />
      <TestimonialsSection />
      <LocationSection />
    </div>
  );
}


