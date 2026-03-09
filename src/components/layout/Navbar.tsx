"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Tariff", href: "/tariff" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Reservation", href: "/booking" },
  { label: "Events", href: "/events", hasDropdown: true },
  { label: "Facilities", href: "/facilities" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`overflow-hidden border-b bg-white/95 text-[#1e63b6] backdrop-blur transition-all duration-300 ${
          scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-10 border-slate-300/80 opacity-100"
        }`}
      >
        <div className="container flex h-10 items-center justify-between text-sm">
          <p className="hidden items-center gap-1 md:inline-flex">
            <MapPin className="h-4 w-4" />
            Mahad Phata, Old Mumbai-Pune Hwy, Khopoli, Raigad
          </p>
          <div className="ml-auto inline-flex items-center gap-2 md:gap-3">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-4 w-4" />
              +917400451254
            </span>
            <span className="text-slate-400">|</span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-4 w-4" />
              info@uksresort.com
            </span>
          </div>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-transparent bg-[#0b0440] shadow-lg"
            : "border-transparent bg-transparent"
        }`}
      >
      <div className="container flex h-20 items-center justify-between text-white">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo 1.png"
            alt="UKS Logo"
            width={126}
            height={56}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 text-[1.03rem] font-semibold lg:flex">
          {navLinks.map((item) => (
            <Link key={item.label} href={item.href} className="inline-flex items-center gap-1 leading-none transition hover:text-cyan-300">
              {item.label}
              {item.hasDropdown ? <ChevronDown className="h-4 w-4" /> : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button asChild className="h-11 rounded-full bg-white px-8 text-sm font-bold tracking-[0.04em] text-slate-900 hover:bg-slate-100">
            <Link href="/booking">BOOK NOW</Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      </div>

      {open ? (
        <div
          className={`border-t px-4 py-4 lg:hidden ${
            scrolled
              ? "border-white/10 bg-[#0b0440]/95"
              : "border-white/15 bg-slate-950/70 backdrop-blur-xl"
          }`}
        >
          <nav className="container grid gap-3 text-sm font-semibold text-white">
            {navLinks.map((item) => (
              <Link key={item.label} href={item.href} className="rounded-md px-2 py-2 transition hover:bg-white/10" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

