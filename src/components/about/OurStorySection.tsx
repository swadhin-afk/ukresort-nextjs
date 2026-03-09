import Image from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import mainImage from "@/assets/home-imgs/room-img1.jpg";
import sideImageOne from "@/assets/home-imgs/superdeluxe.jpg";
import sideImageTwo from "@/assets/home-imgs/deluxe1.jpg";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export function OurStorySection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#f3f5f8_0%,#edf1f6_100%)] py-14 md:py-24`}>
      <div className="container">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#3d4dc0]">About UK&apos;s Resort</p>
            <h2
              className={`${headingFont.className} mt-4 text-[2rem] font-semibold leading-[1.04] tracking-[-0.01em] text-slate-900 md:text-[2.95rem]`}
            >
              Hospitality In The Lush Green Landscape Of Khopoli
            </h2>

            <div className="mt-7 space-y-3 text-sm leading-7 text-slate-700 md:text-[0.98rem] md:leading-8">
              <p>
                Just a few miles from the outskirts of Mumbai&apos;s concrete jungle, this resort creates a complete at-home experience for leisure,
                business, and family stays.
              </p>
              <p>
                A signature business hotel with scenic surroundings, thoughtfully designed spaces, and service standards that blend naturally with
                modern lifestyles.
              </p>
              <p>Manicured gardens spanning over 85,000 sq.ft. with mountain views create a perfect backdrop for stays, corporate retreats, and events.</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.7)]">
                <h3 className={`${headingFont.className} text-[1.55rem] font-semibold leading-none text-slate-900 md:text-[1.7rem]`}>Vision</h3>
                <p className="mt-3 text-xs leading-6 text-slate-700 md:text-sm md:leading-7">
                  To be the most loved getaway in Khopoli by blending nature, comfort, and premium hospitality.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.7)]">
                <h3 className={`${headingFont.className} text-[1.55rem] font-semibold leading-none text-slate-900 md:text-[1.7rem]`}>Mission</h3>
                <p className="mt-3 text-xs leading-6 text-slate-700 md:text-sm md:leading-7">
                  To deliver memorable stays through warm service, thoughtful spaces, and experiences for families, leisure, and corporate guests.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="relative h-72 overflow-hidden rounded-3xl border border-white/70 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.72)] md:h-[23rem]">
              <Image src={mainImage} alt="UK's Resort exterior" fill className="object-cover" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-5">
              <div className="relative h-44 overflow-hidden rounded-3xl border border-white/70 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.72)] md:h-64">
                <Image src={sideImageOne} alt="UK's Resort room view" fill className="object-cover" />
              </div>
              <div className="relative h-44 overflow-hidden rounded-3xl border border-white/70 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.72)] md:h-64">
                <Image src={sideImageTwo} alt="UK's Resort suite interior" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
