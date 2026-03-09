import { Outfit } from "next/font/google";

const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export function ContactEnquirySection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#f1f4f8_0%,#eef2f6_100%)] pb-16 md:pb-20`}>
      <div className="container">
        <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200/80 bg-white/55 p-5 shadow-[0_24px_56px_-46px_rgba(15,23,42,0.45)] backdrop-blur-sm md:p-7">
          <form className="space-y-5 md:space-y-6">
            <div className="grid gap-3 md:grid-cols-3 md:gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="h-14 rounded-xl border border-slate-300/80 bg-white/75 px-4 text-lg text-slate-700 outline-none transition focus:border-[#6e6ea3] focus:ring-2 focus:ring-[#6e6ea3]/20"
              />
              <input
                type="email"
                placeholder="Email Address *"
                className="h-14 rounded-xl border border-slate-300/80 bg-white/75 px-4 text-lg text-slate-700 outline-none transition focus:border-[#6e6ea3] focus:ring-2 focus:ring-[#6e6ea3]/20"
              />
              <input
                type="tel"
                placeholder="Phone Number (Optional)"
                className="h-14 rounded-xl border border-slate-300/80 bg-white/75 px-4 text-lg text-slate-700 outline-none transition focus:border-[#6e6ea3] focus:ring-2 focus:ring-[#6e6ea3]/20"
              />
            </div>

            <textarea
              rows={6}
              placeholder="How can we help you?"
              className="w-full rounded-xl border border-slate-300/80 bg-white/75 px-4 py-4 text-lg text-slate-700 outline-none transition focus:border-[#6e6ea3] focus:ring-2 focus:ring-[#6e6ea3]/20"
            />

            <div className="flex justify-center">
              <button
                type="submit"
                className="h-9 min-w-[11rem] rounded-full bg-[#7c7da8] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#6f709a]"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
