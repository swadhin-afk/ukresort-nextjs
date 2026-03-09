"use client";

import { Cormorant_Garamond, Outfit } from "next/font/google";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export function LocationSection() {
  return (
    <section className={`${bodyFont.className} bg-[linear-gradient(180deg,#f5f6f8_0%,#eef1f5_100%)] py-16 md:py-24`}>
      <div className="container">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_28px_60px_-38px_rgba(15,23,42,0.5)] md:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">Location</p>
              <h2 className={`${headingFont.className} mt-4 max-w-xl text-4xl font-semibold leading-[1.08] text-slate-900 md:text-5xl`}>
                A Hidden Retreat in the Heart of Maharashtra
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                Located just 3 hours from Mumbai and 2 hours from Pune, UK&apos;s Resort offers the perfect weekend escape.
                Surrounded by the Western Ghats, our resort provides a picturesque setting for your perfect getaway.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                    <MapPin className="h-5 w-5 text-[#0b0440]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Address</p>
                    <p className="mt-1 text-base leading-relaxed text-slate-800">
                      Mahad Phata, Old Mumbai-Pune Hwy, Khopoli, Maharashtra 410202
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                      <Phone className="h-5 w-5 text-[#0b0440]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Phone</p>
                      <a href="tel:+917400451254" className="mt-1 inline-block text-base text-slate-800 hover:text-slate-900">
                        +91 7400451254
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                      <Mail className="h-5 w-5 text-[#0b0440]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Email</p>
                      <a href="mailto:info@uksresort.com" className="mt-1 inline-block text-base text-slate-800 hover:text-slate-900">
                        info@uksresort.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=UK%27S+RESORT%2C+Khopoli"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-800 md:text-base"
                >
                  Click here for directions to reach UK&apos;S Resort from your destination
                </a>
                <Button asChild className="h-10 rounded-full bg-[#0b0440] px-6 text-sm font-semibold text-white hover:bg-[#0a0336]">
                  <a href="https://www.google.com/maps/dir/?api=1&destination=UK%27S+RESORT%2C+Khopoli" target="_blank" rel="noreferrer">
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">
                UK&apos;s Resort, Khopoli
              </div>
              <iframe
                title="UK's Resort Map"
                src="https://www.google.com/maps?q=UK%27S+RESORT%2C+Khopoli&output=embed"
                className="h-[30rem] w-full border-0 md:h-[36rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
