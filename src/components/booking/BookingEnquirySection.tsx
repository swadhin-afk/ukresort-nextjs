"use client";

import { useState } from "react";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { DatePickerField } from "@/components/ui/DatePickerField";

const headingFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const bodyFont = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export function BookingEnquirySection() {
  const [arrivalDate, setArrivalDate] = useState<Date | null>(null);
  const [departureDate, setDepartureDate] = useState<Date | null>(null);

  return (
    <section className={`${bodyFont.className} bg-[#e9edf3] py-12 md:py-16`}>
      <div className="container">
        <h2
          className={`${headingFont.className} text-center text-[2.2rem] font-semibold leading-tight tracking-tight text-slate-900 md:text-[3.3rem]`}
        >
          Please fill in the form and we&rsquo;ll be in touch shortly
        </h2>

        <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_28px_70px_-45px_rgba(15,23,42,0.45)] md:mt-10 md:p-10">
          <form className="space-y-6 md:space-y-8">
            <div className="grid gap-5 md:grid-cols-3">
              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Name</span>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="h-14 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 text-lg text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/30"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Email</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="h-14 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 text-lg text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/30"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Mobile</span>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className="h-14 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 text-lg text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/30"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-4">
              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Arrival</span>
                <DatePickerField
                  selected={arrivalDate}
                  onChange={(date) => {
                    setArrivalDate(date);
                    if (departureDate && date && departureDate < date) {
                      setDepartureDate(date);
                    }
                  }}
                  minDate={new Date()}
                  placeholder="Pick a date"
                  ariaLabel="Arrival date"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Departure</span>
                <DatePickerField
                  selected={departureDate}
                  onChange={setDepartureDate}
                  minDate={arrivalDate ?? new Date()}
                  placeholder="Pick a date"
                  ariaLabel="Departure date"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Adults</span>
                <select className="h-14 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 text-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500/30">
                  <option value="">Select</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Select Offers</span>
                <select className="h-14 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 text-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500/30">
                  <option value="">Select</option>
                  <option value="weekend">Weekend Offer</option>
                  <option value="family">Family Package</option>
                  <option value="corporate">Corporate Booking</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-lg font-medium text-slate-900 md:text-xl">Message</span>
              <textarea
                rows={3}
                placeholder="Write your message"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 py-4 text-lg text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/30"
              />
            </label>

            <div className="pt-1 text-center">
              <button
                type="submit"
                className="min-h-14 rounded-full bg-[#5b5878] px-12 py-3 text-xl font-semibold text-white shadow-[0_16px_36px_-18px_rgba(31,41,55,0.8)] transition hover:bg-[#4e4b69]"
              >
                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
