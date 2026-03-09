import Link from "next/link";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export function Footer() {
  return (
    <footer className={`${bodyFont.className} bg-[radial-gradient(circle_at_top,_#0f1f38_0%,_#070f1e_45%,_#040910_100%)] text-white`}>
      <div className="container pt-14 lg:pt-16">
        <div className="grid items-start gap-10 py-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <p className={`${headingFont.className} text-4xl font-semibold leading-none tracking-wide`}>UKS</p>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-white/70">Resort Khopoli</p>

            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <span key={i} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 transition hover:bg-white/15">
                  <Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>

        <div>
          <p className={`${headingFont.className} text-3xl font-semibold`}>Quick Links</p>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-white/85">
            <Link href="/about" className="transition hover:text-white">About</Link>
            <Link href="/rooms" className="transition hover:text-white">Rooms</Link>
            <Link href="/gallery" className="transition hover:text-white">Gallery</Link>
            <Link href="/contact" className="transition hover:text-white">Contact</Link>
            <Link href="/events" className="transition hover:text-white">Events</Link>
            <Link href="/tariff" className="transition hover:text-white">Tariff</Link>
            <Link href="/facilities" className="transition hover:text-white">Facilities</Link>
          </div>
        </div>

        <div>
          <p className={`${headingFont.className} text-3xl font-semibold`}>Recognition</p>
          <a
            className="widCOEClickWrap mt-5 block rounded-xl border border-emerald-300/35 bg-emerald-400/10 px-5 py-5"
            target="_blank"
            rel="noreferrer"
            href="https://www.tripadvisor.in/Hotel_Review-g1568568-d4609539-Reviews-UK_s_Resort_Khopoli-Khopoli_Raigad_District_Maharashtra.html"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">Certificate of Excellence 2016</p>
            <p className="mt-3 text-2xl font-semibold text-emerald-50">Tripadvisor</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-200 underline underline-offset-4">Read Reviews</p>
          </a>
        </div>

        <div>
          <p className={`${headingFont.className} text-3xl font-semibold`}>Get Connected</p>
          <div className="mt-5 space-y-2 text-sm text-white/90">
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> +91 98220 12343</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> +91 87798 14559</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> +91 74004 51254</p>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/90"><Mail className="h-4 w-4 shrink-0" /> info@uksresort.com</p>
          <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-white/90">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Ashtavinayak Mahad Phata, Old Mumbai - Pune Highway (NH-4), Khopoli, Dist. Raigad - 410203,
              Maharashtra, India.
            </span>
          </p>
        </div>
      </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container py-5 text-center text-sm leading-7 text-white/80">
          <p>(c) {new Date().getFullYear()} UK&apos;s Resort. All rights reserved.</p>
          <p>Designed and Developed By CredenceSoft, Powered By BookOne.</p>
        </div>
      </div>
    </footer>
  );
}
