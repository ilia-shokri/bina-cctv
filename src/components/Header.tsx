"use client";
import Link from "next/link";
import { useState } from "react";
import { Camera, Menu, Phone, X } from "lucide-react";
import { site } from "@/data/site-data";

const links = [
  { href: "/#services", label: "خدمات" },
  { href: "/#areas", label: "مناطق تحت پوشش" },
  { href: "/#about", label: "درباره ما" },
  { href: "/#faq", label: "سوالات متداول" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold">
          <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-white"><Camera className="size-5" aria-hidden /></span>
          {site.name}
        </Link>
        <nav aria-label="منوی اصلی" className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
          {links.map((l) => <Link key={l.href} href={l.href} className="transition hover:text-brand-600">{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${site.phone}`} className="hidden h-10 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white transition hover:bg-brand-700 sm:flex">
            <Phone className="size-4" aria-hidden /> <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <button type="button" aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-xl border border-slate-200 md:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="منوی موبایل" className="border-t border-slate-100 bg-white px-4 py-2 md:hidden">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium">{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
