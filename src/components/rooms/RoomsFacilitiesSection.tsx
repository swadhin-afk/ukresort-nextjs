import {
  AirVent,
  BadgePlus,
  BedSingle,
  BriefcaseMedical,
  CarTaxiFront,
  Dumbbell,
  Newspaper,
  ParkingCircle,
  ShowerHead,
  Shirt,
  Soup,
  Tv,
  Waves,
  Wifi,
  Accessibility
} from "lucide-react";
import type { ComponentType } from "react";
import { Cormorant_Garamond, Outfit } from "next/font/google";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

type FacilityItem = {
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const complimentary: FacilityItem[] = [
  { label: "Air Conditioning", icon: AirVent },
  { label: "Free Parking", icon: ParkingCircle },
  { label: "Gym", icon: Dumbbell },
  { label: "Daily housekeeping", icon: BadgePlus },
  { label: "Complimentary Toiletries", icon: ShowerHead },
  { label: "Wheelchair assistance", icon: Accessibility },
  { label: "Internet access", icon: Wifi },
  { label: "Hot/Cold Running Water", icon: Waves },
  { label: "Swimming Pool", icon: Waves },
  { label: "Complimentary newspaper", icon: Newspaper }
];

const chargeable: FacilityItem[] = [
  { label: "Laundry", icon: Shirt },
  { label: "Meeting Rooms", icon: Tv },
  { label: "Banquet Facility", icon: Soup },
  { label: "Doctor on call", icon: BriefcaseMedical },
  { label: "Airport transfer and car rental", icon: CarTaxiFront },
  { label: "Extra bed", icon: BedSingle }
];

function FacilityGrid({ items }: { items: FacilityItem[] }) {
  return (
    <div className="grid gap-x-10 gap-y-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <item.icon className="h-5 w-5 text-slate-600" />
          <p className="text-base font-medium text-slate-800 md:text-lg">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function RoomsFacilitiesSection() {
  return (
    <section className={`${bodyFont.className} bg-[#eaf2f6] py-10 md:py-14`}>
      <div className="container rounded-none bg-[#eaf2f6] p-2 md:p-4">
        <h3 className={`${headingFont.className} text-4xl font-semibold leading-none text-slate-900 md:text-5xl`}>
          Facilities with compliments
        </h3>
        <div className="mt-6">
          <FacilityGrid items={complimentary} />
        </div>

        <h3 className={`${headingFont.className} mt-10 text-4xl font-semibold leading-none text-slate-900 md:text-5xl`}>
          Facilities on charge
        </h3>
        <div className="mt-6">
          <FacilityGrid items={chargeable} />
        </div>
      </div>
    </section>
  );
}
