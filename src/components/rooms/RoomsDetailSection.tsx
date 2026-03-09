import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { ChevronLeft, ChevronRight, Clock3, Hotel } from "lucide-react";
import deluxeImage from "@/assets/home-imgs/deluxe1.jpg";
import superDeluxeImage from "@/assets/home-imgs/superdeluxe.jpg";

type RoomInfo = {
  title: string;
  image: StaticImageData;
  description: string;
  priceLine: string;
  facilities: string[];
};

const rooms: RoomInfo[] = [
  {
    title: "Deluxe Room",
    image: deluxeImage,
    description:
      "Superior rooms can be set-up as either a queen bed or two single beds along with a study / workspace.",
    priceLine: "3,950 + GST per night + taxes",
    facilities: ["Room Service", "TV", "Bottled Water", "Guest Toiletries", "WiFi", "Morning Newspaper"]
  },
  {
    title: "Super Deluxe Room",
    image: superDeluxeImage,
    description:
      "The Superior Deluxe Room offers a fantastic view for you to make the most of, with a luxurious interior making your stay truly memorable.",
    priceLine: "4,950 + GST per night + taxes",
    facilities: ["Room Service", "Laundry", "Toiletries", "Luggage Assistance", "Newspaper", "In-room Sofa"]
  }
];

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export function RoomsDetailSection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#eef3f8_0%,#e6edf4_100%)] py-14 md:py-20`}>
      <div className="container">
        <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200/80 bg-white/70 px-4 py-8 text-center shadow-[0_28px_70px_-48px_rgba(15,23,42,0.55)] backdrop-blur-sm md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5a68b4] md:text-xs">
            Relax, Rejuvenate, Repeat At UK&apos;s Resort
          </p>
          <div className="mt-3 flex items-center justify-center gap-5">
            <span className="h-px w-14 bg-slate-900/40" />
            <h2 className={`${headingFont.className} text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl`}>Rooms</h2>
            <span className="h-px w-14 bg-slate-900/40" />
          </div>
        </div>

        <div className="mt-8 space-y-8 md:mt-10 md:space-y-10">
          {rooms.map((room) => (
            <article
              key={room.title}
              className="rounded-3xl border border-slate-200/75 bg-white/80 p-4 shadow-[0_28px_70px_-50px_rgba(15,23,42,0.65)] backdrop-blur-sm md:p-6"
            >
              <div className="grid gap-7 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <div className="relative h-64 overflow-hidden rounded-2xl ring-1 ring-white/70 md:h-[23rem]">
                    <Image src={room.image} alt={room.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.05),rgba(2,6,23,0.18))]" />
                    <button
                      type="button"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-sm"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-sm"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <span className="absolute bottom-3 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-white/70" />
                  </div>

                  <h3 className={`${headingFont.className} mt-4 text-[2.1rem] font-semibold leading-none tracking-tight text-slate-900 md:text-[2.7rem]`}>
                    {room.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 md:text-[0.98rem]">
                    <Link href="#" className="font-medium text-[#2648d3] hover:underline">
                      Take a Virtual Tour
                    </Link>{" "}
                    {`Rs. ${room.priceLine}`}
                  </p>
                </div>

                <div className="flex flex-col">
                  <p className="text-[0.98rem] leading-7 text-slate-700 md:text-base md:leading-8">{room.description}</p>

                  <div className="mt-6 flex gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4">
                    <Clock3 className="mt-1 h-5 w-5 text-[#2b48cb]" />
                    <p className="text-sm leading-7 text-slate-700 md:text-[0.98rem] md:leading-7">
                      <span className="font-semibold text-[#2648d3]">Check-in & Check-out:</span> Standard check-in is at{" "}
                      12:00 PM and check-out is at 11:00 AM; please contact the front desk for any extensions.
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2">
                    <Hotel className="h-5 w-5 text-[#2b48cb]" />
                    <p className={`${headingFont.className} text-[2rem] font-semibold leading-none text-[#2648d3] md:text-[2.2rem]`}>Facilities</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {room.facilities.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 shadow-[0_8px_20px_-16px_rgba(15,23,42,0.6)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-end gap-3 md:gap-4">
                    <Link href="#" className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-800 underline underline-offset-4 hover:text-slate-900">
                      View Details
                    </Link>
                    <Link
                      href="/booking"
                      className="rounded-full border border-slate-900 bg-slate-900 px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-slate-800 md:px-7"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
