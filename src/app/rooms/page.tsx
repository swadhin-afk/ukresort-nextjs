import { Cormorant_Garamond, Outfit } from "next/font/google";
import { RoomsDetailSection } from "@/components/rooms/RoomsDetailSection";
import { RoomsFacilitiesSection } from "@/components/rooms/RoomsFacilitiesSection";
import { RoomsAmenitiesHighlightSection } from "@/components/rooms/RoomsAmenitiesHighlightSection";
import Image from "next/image";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function RoomsPage() {
  return (
    <div className={`${bodyFont.className} bg-slate-100`}>
      <section className="relative isolate min-h-[76svh] overflow-hidden md:min-h-[84svh]">
        <Image
          src="/home-imgs/3.avif"
          alt="UK's Resort room hero"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,12,26,0.56),rgba(8,12,26,0.56))]" />
        <div className="container flex min-h-[76svh] items-center justify-center pt-20 pb-10 text-center text-white md:min-h-[84svh] md:pt-24">
          <h1 className={`${headingFont.className} max-w-5xl text-[3rem] font-semibold leading-[0.94] md:text-[5.8rem]`}>
            Your Comfort is Our Masterpiece.
            <br />
            Explore Our World-Class Rooms.
          </h1>
        </div>
      </section>
      <RoomsDetailSection />
      <RoomsFacilitiesSection />
      <RoomsAmenitiesHighlightSection />
    </div>
  );
}
