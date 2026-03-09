import Image from "next/image";
import heroDiningImage from "@/assets/home-imgs/restaurant1.jpg";
import { DiningShowcaseSection } from "@/components/dining/DiningShowcaseSection";
import { Cormorant_Garamond, Outfit } from "next/font/google";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function DiningPage() {
  return (
    <div className={`${bodyFont.className} bg-slate-100`}>
      <section className="relative isolate min-h-[76svh] overflow-hidden md:min-h-[84svh]">
        <Image
          src={heroDiningImage}
          alt="Dining hero"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />

      </section>
      <DiningShowcaseSection />
    </div>
  );
}
