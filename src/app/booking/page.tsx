import { BookingEnquirySection } from "@/components/booking/BookingEnquirySection";
import bookingHeroImage from "@/assets/home-imgs/4.png";
import Image from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";


const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function BookingPage() {
  return (
    <div className={`${bodyFont.className} bg-slate-100`}>
      <section className="relative isolate min-h-[72svh] overflow-hidden md:min-h-[80svh]">
        <Image
          src={bookingHeroImage}
          alt="Reservation hero"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 z-0 object-cover object-center"
        />
        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(15,23,42,0.52),rgba(15,23,42,0.52))]" />
        <div className="container relative z-20 flex min-h-[72svh] items-center justify-center pt-20 pb-10 text-center text-white md:min-h-[80svh] md:pt-24">
          <h1 className={`${headingFont.className} max-w-6xl text-[3rem] font-semibold leading-[1.02] md:text-[5.2rem]`}>
            A perfect stay is just a few details away.
          </h1>
        </div>
      </section>

      <BookingEnquirySection />
    </div>
  );
}
