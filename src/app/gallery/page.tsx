import Image from "next/image";
import heroImage from "@/assets/home-imgs/uks-exterior-1.jpg";
import { GalleryShowcaseSection } from "@/components/gallery/GalleryShowcaseSection";
import { Cormorant_Garamond, Outfit } from "next/font/google";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function GalleryPage() {
  return (
    <div className={`${bodyFont.className} bg-slate-100`}>
      <section className="relative isolate min-h-[72svh] overflow-hidden md:min-h-[80svh]">
        <Image
          src={heroImage}
          alt="UK's Resort, Khopoli"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,23,42,0.52),rgba(15,23,42,0.52))]" />
        <div className="container flex min-h-[72svh] items-center justify-center pt-20 pb-10 text-center text-white md:min-h-[80svh] md:pt-24">
          <h1 className={`${headingFont.className} text-5xl font-semibold leading-[0.95] md:text-7xl`}>UK&apos;S Resort, Khopoli</h1>
        </div>
      </section>
      <GalleryShowcaseSection />
    </div>
  );
}
