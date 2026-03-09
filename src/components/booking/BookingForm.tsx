"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { resorts } from "@/lib/data";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { setNights, setSelectedResortId } from "@/lib/features/bookingSlice";

export function BookingForm() {
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const dispatch = useAppDispatch();
  const { selectedResortId, nights } = useAppSelector((state) => state.booking);
  const selectedResort = resorts.find((resort) => resort.id === selectedResortId) ?? resorts[0];

  const baseAmount = selectedResort.priceFrom * nights;
  const serviceFee = Math.round(baseAmount * 0.08);
  const total = useMemo(() => baseAmount + serviceFee, [baseAmount, serviceFee]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Guest Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Input placeholder="Full Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} />
          <Input placeholder="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <select
            className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            value={selectedResortId}
            onChange={(e) => {
              dispatch(setSelectedResortId(e.target.value));
            }}
          >
            {resorts.map((resort) => (
              <option key={resort.id} value={resort.id}>
                {resort.name}
              </option>
            ))}
          </select>
          <Input type="date" aria-label="Check in" />
          <Input type="date" aria-label="Check out" />
          <Input
            type="number"
            min={1}
            max={14}
            value={nights}
            onChange={(e) => dispatch(setNights(Number(e.target.value) || 1))}
            className="sm:col-span-2"
            aria-label="Nights"
          />
        </CardContent>
        <CardFooter>
          <Button className="w-full">Confirm Booking</Button>
        </CardFooter>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Price Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>{selectedResort.name}</span>
            <span>${selectedResort.priceFrom}/night</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Duration</span>
            <span>{nights} nights</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Service fee</span>
            <span>${serviceFee}</span>
          </div>
          <div className="h-px bg-slate-200" />
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span className="text-primary">${total}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
