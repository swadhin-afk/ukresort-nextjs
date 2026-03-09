import Image, { StaticImageData } from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import poolImage from "@/assets/home-imgs/swimming-pool-image.JPG";
import kidsImage from "@/assets/home-imgs/kids6.JPG";
import gymImage from "@/assets/home-imgs/gym.jpg";
import outdoorImage from "@/assets/home-imgs/picnic-image.JPG";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

type Amenity = {
  title: string;
  image: StaticImageData;
};

const amenities: Amenity[] = [
  { title: "Swimming Pool", image: poolImage },
  { title: "Kid's Play Area", image: kidsImage },
  { title: "Gymnasium", image: gymImage },
  { title: "Outdoor Activities", image: outdoorImage }
];

export function AmenitiesSection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#edf2f6_0%,#e6edf3_100%)] py-14 md:py-24`}>
      <div className="container">
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <div className="flex items-center gap-4">
            <span className="h-1 w-16 bg-[#3730a3]" />
            <h2 className={`${headingFont.className} text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl`}>
              Discover Our Amenities
            </h2>
          </div>
          <p className="max-w-2xl text-center text-base leading-relaxed text-slate-700 md:ml-auto md:text-right md:text-lg">
            We offer a complete range of amenities to ensure a comfortable and enjoyable visit for every guest.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {amenities.map((item) => (
            <div key={item.title} className="group relative h-64 overflow-hidden rounded-2xl border border-white/60 shadow-[0_22px_50px_-35px_rgba(15,23,42,0.6)]">
              <Image src={item.image} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,20,0.1),rgba(5,9,20,0.72))]" />
              <h3 className={`${headingFont.className} absolute bottom-5 left-5 text-3xl font-semibold leading-none tracking-tight text-white`}>
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
