import Image from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import restaurantImage from "@/assets/home-imgs/restaurant2.jpg";
import eventImage from "@/assets/home-imgs/wedding1.jpg";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export function SignatureSpacesSection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#eef2f6_0%,#e9eef4_100%)] py-16 md:py-24`}>
      <div className="container space-y-14 md:space-y-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative h-64 overflow-hidden rounded-3xl border border-white/70 shadow-[0_28px_65px_-45px_rgba(15,23,42,0.75)] md:h-96">
            <Image src={restaurantImage} alt="Restaurant and bar" fill className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.06),rgba(2,6,23,0.18))]" />
          </div>
          <div className="max-w-xl">
            <h2 className={`${headingFont.className} text-4xl font-semibold leading-[1] tracking-[-0.01em] text-slate-900 md:text-[4.2rem]`}>
              Restaurant & Bar
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700 md:text-[1.02rem] md:leading-9">
              Indulge in culinary excellence at our Multi-Cuisine Restaurant, unwind with a curated drink selection at
              The Resort Bar, and elevate your experience with outdoor dining set amidst the picturesque gardens.
            </p>
          </div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 max-w-xl lg:order-1">
            <h2 className={`${headingFont.className} text-4xl font-semibold leading-[1] tracking-[-0.01em] text-slate-900 md:text-[4.2rem]`}>
              Events & Conferences
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700 md:text-[1.02rem] md:leading-9">
              Host seamless, successful gatherings in our Professional Conference Halls with modern technology,
              celebrate grand milestones across our extravagant Banquets & Lawns.
            </p>
          </div>
          <div className="relative order-1 h-64 overflow-hidden rounded-3xl border border-white/70 shadow-[0_28px_65px_-45px_rgba(15,23,42,0.75)] md:h-96 lg:order-2">
            <Image src={eventImage} alt="Events and conferences" fill className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.06),rgba(2,6,23,0.18))]" />
          </div>
        </div>
      </div>
    </section>
  );
}
