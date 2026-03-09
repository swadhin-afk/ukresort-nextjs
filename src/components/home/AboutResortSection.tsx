import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"], display: "swap",});
const bodyFont = Manrope({subsets: ["latin"],weight: ["400", "500", "600"],display: "swap",});
const gallery = [
  {
    src: "/home-imgs/1.avif",
    alt: "Resort suite interior",
  },
  {
    src: "/home-imgs/2.avif",
    alt: "Luxury resort room",
  },
  {
    src: "/home-imgs/3.avif",
    alt: "Mountain-facing relaxation deck",
  },
  {
    src: "/home-imgs/4.avif",
    alt: "Resort pool and mountain view",
  },
];

export function AboutResortSection() {
  return (
    <section
      className={`${bodyFont.className} bg-[linear-gradient(180deg,#edf2f8_0%,#f4f6fb_100%)] py-16 md:py-24`}
    >
      <div className="container grid items-start gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
        
        {/* LEFT CONTENT */}
        <div className="max-w-3xl">
          <h2
            className={`${headingFont.className} text-4xl font-semibold leading-[1.02] tracking-tight text-slate-900 md:text-5xl`}
          >
            About UK&apos;s Resort
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 md:text-[1.05rem]">
            <p className="text-[1.2rem] font-medium leading-[1.55] text-slate-800 md:text-[1.35rem]">
              The Name That Redefines Hospitality Par-Excellence In The Lush Green Landscape At Khopoli.
            </p>
            <p className="text-[1.06rem] leading-[1.85] text-slate-700 md:text-[1.12rem]">
              Just a few miles from the outskirts of Mumbai&apos;s concrete jungle,
              this resort creates a complete at-home experience for leisure,
              business, and family stays.
            </p>
            <p className="text-[1.06rem] leading-[1.85] text-slate-700 md:text-[1.12rem]">
              A signature business hotel with scenic surroundings,
              thoughtfully designed spaces, and service standards that blend
              naturally with modern lifestyles.
            </p>
            <p className="text-[1.06rem] leading-[1.85] text-slate-700 md:text-[1.12rem]">
              Manicured gardens spanning over 85,000 sq.ft. with mountain views
              create a perfect backdrop for stays, corporate retreats, and
              events.
            </p>
          </div>

          {/* VISION & MISSION */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/80 bg-white/95 p-6 shadow-lg">
              <h3
                className={`${headingFont.className} text-3xl font-semibold text-slate-900`}
              >
                Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                To serve all our guests with a personal touch, making them feel
                on top of the world.
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/95 p-6 shadow-lg">
              <h3
                className={`${headingFont.className} text-3xl font-semibold text-slate-900`}
              >
                Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                Be the first choice of our guests by creating memorable and
                joyful stay experiences.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-start sm:justify-center lg:justify-start">
            <Link
              href="#home-hero"
              className="rounded-full border border-slate-700 px-9 py-3 text-xl font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white"
            >
              Know More
            </Link>
          </div>
        </div>

        {/* RIGHT GALLERY */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4 md:gap-5">
            <div className="relative col-span-2 h-52 overflow-hidden rounded-3xl md:h-60">
              <Image
                src={gallery[0].src}
                alt={gallery[0].alt}
                fill
                unoptimized
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="relative h-60 overflow-hidden rounded-3xl md:h-64">
              <Image
                src={gallery[1].src}
                alt={gallery[1].alt}
                fill
                unoptimized
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="relative h-60 overflow-hidden rounded-3xl md:h-64">
              <Image
                src={gallery[2].src}
                alt={gallery[2].alt}
                fill
                unoptimized
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="relative col-span-2 h-48 overflow-hidden rounded-3xl md:h-56">
              <Image
                src={gallery[3].src}
                alt={gallery[3].alt}
                fill
                unoptimized
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          </div>
          {/* EXPERIENCE BOX */}
          <div className="mt-4 flex justify-start">
            <div className="rounded-2xl border border-slate-200/40 bg-slate-950 px-6 py-4 text-white shadow-lg">
              <p
                className={`${headingFont.className} text-4xl font-semibold leading-none`}
              >
                10+
              </p>
              <p className="text-sm font-medium uppercase tracking-wider text-slate-200">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
