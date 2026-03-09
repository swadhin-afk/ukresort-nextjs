import Image from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import {
  Accessibility,
  BedSingle,
  BriefcaseMedical,
  CarTaxiFront,
  Dumbbell,
  ParkingCircle,
  Presentation,
  Waves
} from "lucide-react";
import leftImage from "@/assets/home-imgs/picnic-image2.jpg";
import centerImage from "@/assets/home-imgs/Water-Park-13.jpg";
import rightImage from "@/assets/home-imgs/picnic-image3.jpg";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

const amenityCards = [
  { label: "Swimming Pool", icon: Waves },
  { label: "Conference Room", icon: Presentation },
  { label: "Car Rentals & Airport Transfers", icon: CarTaxiFront },
  { label: "Free Parking", icon: ParkingCircle },
  { label: "Doctor On-call", icon: BriefcaseMedical },
  { label: "Fitness Center", icon: Dumbbell },
  { label: "Extra Bed (on request)", icon: BedSingle },
  { label: "Wheelchair Accessible", icon: Accessibility }
];

export function RoomsAmenitiesHighlightSection() {
  return (
    <section className={`${bodyFont.className} overflow-hidden bg-[linear-gradient(180deg,#0f5fb3_0%,#0a4d96_72%,#eaf2f6_72%,#eaf2f6_100%)] py-10 md:py-14`}>
      <div className="container">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {amenityCards.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-white/20 bg-white/16 px-5 py-8 text-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-[1px]"
            >
              <item.icon className="mx-auto h-8 w-8 text-white/90" strokeWidth={1.9} />
              <p className={`${headingFont.className} mt-5 text-[1.9rem] leading-[1.1]`}>{item.label}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid items-end gap-0 md:grid-cols-3">
          <div className="relative h-56 overflow-hidden md:h-72 lg:h-80">
            <Image src={leftImage} alt="Outdoor recreation at the resort" fill className="object-cover" />
          </div>
          <div className="relative z-10 -mt-6 h-64 overflow-hidden shadow-2xl md:-mt-8 md:h-[22rem] lg:h-[25rem]">
            <Image src={centerImage} alt="Resort pool and water attractions" fill className="object-cover" />
          </div>
          <div className="relative h-56 overflow-hidden md:h-72 lg:h-80">
            <Image src={rightImage} alt="Resort activity zone view" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
