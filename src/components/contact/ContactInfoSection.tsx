import Image from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import leftImage from "@/assets/home-imgs/uks-exterior-1.jpg";
import rightImage from "@/assets/home-imgs/picnic-image3.jpg";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export function ContactInfoSection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#f6f8fb_0%,#f1f4f8_100%)] py-12 md:py-14`}>
      <div className="container">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#22274e]">Contact Us</p>
          <div className="mt-3 flex items-center justify-center gap-5">
            <span className="h-px w-14 bg-[#2b245a]" />
            <h2 className={`${headingFont.className} text-5xl font-semibold leading-[0.98] text-slate-900 md:text-6xl`}>
              Need Help? We&apos;re Ready
            </h2>
            <span className="h-px w-14 bg-[#2b245a]" />
          </div>
          <p className="mx-auto mt-4 max-w-5xl text-[0.95rem] leading-7 text-slate-700 md:text-base">
            For reservations, enquiries, or any assistance related to your stay, please reach out to us using the
            details below. Our team will respond promptly to help you with all your requirements.
          </p>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          <article className="relative h-[24rem] overflow-hidden rounded-3xl border border-white/70 shadow-[0_28px_60px_-42px_rgba(15,23,42,0.65)]">
            <Image src={leftImage} alt="UK's Resort Contact" fill className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.22),rgba(2,6,23,0.78))]" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
              <h3 className={`${headingFont.className} text-3xl font-semibold leading-none md:text-[2.1rem]`}>UK&apos;s Resort</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.4] md:text-[0.98rem]">
                Ashtvinayak Mahad Phata, Old Mumbai Pune Highway (NH4), Khopoli, Dist. Raigad - 410203, Maharashtra, India.
              </p>
              <p className="mt-1.5 text-[0.9rem] md:text-[0.98rem]">Tel : +91 2192 268333</p>
              <p className="mt-0.5 text-[0.9rem] md:text-[0.98rem]">Mobile : +91 98220 12343</p>
              <p className="mt-0.5 text-[0.9rem] md:text-[0.98rem]">Email : info@uksresort.com</p>
            </div>
          </article>

          <article className="relative h-[24rem] overflow-hidden rounded-3xl border border-white/70 shadow-[0_28px_60px_-42px_rgba(15,23,42,0.65)]">
            <Image src={rightImage} alt="Mumbai Office" fill className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.22),rgba(2,6,23,0.78))]" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
              <h3 className={`${headingFont.className} text-3xl font-semibold leading-none md:text-[2.1rem]`}>Mumbai Office</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.4] md:text-[0.98rem]">
                I Wing 134, Raj Arcade, Opp. D-Mart, Mahavir Nagar, Kandivali West, Mumbai - 400 067
              </p>
              <p className="mt-1.5 text-[0.9rem] md:text-[0.98rem]">Mobile : +91 95947 34734</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
