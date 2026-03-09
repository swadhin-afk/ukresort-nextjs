import { Cormorant_Garamond, Outfit } from "next/font/google";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const roomTariffRows = [
  ["Deluxe", "Rs 3950 + 12% GST on Double Occupancy with Breakfast"],
  ["Super Deluxe", "Rs 4950 + 12% GST on Double Occupancy with Breakfast"],
  ["Extra Person (Above 5 years)", "Rs 1400 + 12% GST with Extra Mattress & Breakfast"],
];

const groupTariffRows = [
  ["Double Occupancy", "Rs. 2750 + 18% GST"],
  ["Triple Occupancy", "Rs. 2550 + 18% GST"],
  ["Quadruple Occupancy", "Rs. 2350 + 18% GST"],
  ["Five Sharing Occupancy", "Rs. 2250 + 18 % GST"],
];

export function TariffShowcaseSection() {
  return (
    <section className={`${bodyFont.className} container py-16 md:py-20`}>
      <h1 className={`${headingFont.className} text-center text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl`}>Tariff</h1>
      <div className="mx-auto mt-8 max-w-6xl space-y-3 text-base leading-relaxed text-slate-700 md:text-[1.03rem] md:leading-8">
        <p>Tariff as follows (Taxes as per Govt Regulations)</p>
        <p>Check in Time: 12:00 Noon Check Out Time: 11:00 AM</p>
      </div>

      <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-3xl border border-slate-200/20 bg-gradient-to-br from-slate-700 via-slate-700 to-slate-800 text-slate-100 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.75)]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/15">
              <th colSpan={2} className={`${headingFont.className} px-6 py-6 text-center text-3xl font-semibold tracking-tight md:text-[3.3rem]`}>
                Tariff For Double Occupancy
              </th>
            </tr>
            <tr className="border-b border-white/15 text-xs uppercase tracking-[0.16em] text-slate-200 md:text-sm">
              <th className="px-8 py-5 text-left font-semibold">Room Type</th>
              <th className="px-8 py-5 text-left font-semibold">CP Plan (Room Rate + Breakfast)</th>
            </tr>
          </thead>
          <tbody className="text-sm md:text-[1.02rem]">
            {roomTariffRows.map((row) => (
              <tr key={row[0]} className="border-b border-white/10 last:border-b-0">
                <td className="px-8 py-5 font-semibold md:w-[34%]">{row[0]}</td>
                <td className="px-8 py-5 leading-relaxed text-slate-100/95">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-3xl border border-slate-200/20 bg-gradient-to-br from-slate-700 via-slate-700 to-slate-800 text-slate-100 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.75)]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/15">
              <th colSpan={2} className={`${headingFont.className} px-6 py-6 text-center text-3xl font-semibold tracking-tight md:text-[3.3rem]`}>
                Package For Over Night Picnic For Groups (MINIMUM 20 PAX)
              </th>
            </tr>
            <tr className="border-b border-white/15">
              <th colSpan={2} className="px-6 py-4 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-slate-200 md:text-xs">
                (Per Person Per Night With All Meals)
                <br />
                Includes 01 Lunch, 01 Hi Tea, 01 Dinner & 01 Breakfast.
              </th>
            </tr>
            <tr className="border-b border-white/15 text-xs uppercase tracking-[0.16em] text-slate-200 md:text-sm">
              <th className="px-8 py-5 text-left font-semibold">Occupancy</th>
              <th className="px-8 py-5 text-left font-semibold">All Days</th>
            </tr>
          </thead>
          <tbody className="text-sm md:text-[1.02rem]">
            {groupTariffRows.map((row) => (
              <tr key={row[0]} className="border-b border-white/10 last:border-b-0">
                <td className="px-8 py-5 font-semibold md:w-[34%]">{row[0]}</td>
                <td className="px-8 py-5 leading-relaxed text-slate-100/95">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mx-auto mt-16 max-w-6xl space-y-5 text-slate-700">
        <h2 className={`${headingFont.className} text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl`}>Tariff for One Day Picnic</h2>
        <p className="text-base leading-relaxed md:text-[1.03rem] md:leading-8">
          TARIFF DAY PICNIC FOR GROUPS (MINIMUM 20 PAX) RATE Rs 1099 PER PERSON + 18 % GST Rates as follows Per Person :
        </p>
        <p className="text-base leading-relaxed md:text-[1.03rem] md:leading-8">
          (Package Per Person Per Night include 01 Lunch,01 Hi Tea,01 Dinner & 01 Break Fast,Entry to Big Water Park,Rain Dance,indoor games,Outdoor
          Games like cricket, Football & Kids Play Park)
        </p>
        <p className="text-base leading-relaxed md:text-[1.03rem] md:leading-8">
          BREAKFAST, IDLI SAMBHAR CHUTNEY, POHA, BREAD OMLETT, TEA+COFFIE, LUNCH, CHICKEN ROGAN JOSH, VEG KADAI, MIX VEG DRY, DAL FRY, JEERA RICE, ROTI,
          NAAN, PARATHA, SALAD, PAPAD, PICKLE, GULAB JAMUN, HI TEA, TEA+COFFIE WITH VEG SANDWICH. Any Dish apart from this will be charged extra.
        </p>
      </div>
    </section>
  );
}
