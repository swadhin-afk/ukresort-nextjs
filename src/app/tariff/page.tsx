import Image from "next/image";
import tariffHero from "@/assets/home-imgs/444d90d06b566eec6f1548a93b8528174be85e57 (1).png";
import { TariffShowcaseSection } from "@/components/tariff/TariffShowcaseSection";

export default function TariffPage() {
  return (
    <div className="bg-slate-100">
      <section className="relative isolate min-h-[76svh] overflow-hidden md:min-h-[84svh]">
        <Image src={tariffHero} alt="Tariff hero" fill priority className="-z-10 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-slate-900/30" />
      </section>
      <TariffShowcaseSection />
    </div>
  );
}
