import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Antenna, Bell, Camera, Check, Monitor, Network, Phone, ShieldCheck, Wrench } from "lucide-react";
import { faqs, locations, regionOrder, regions, services, site, trust } from "@/data/site-data";
import { byRegion, fa, locationPath, regionPath } from "@/lib/content";
import { Faq } from "@/components/Faq";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, Reveal } from "@/components/ui";

const icons = { camera: Camera, bell: Bell, monitor: Monitor, wrench: Wrench, network: Network, antenna: Antenna };

const hasHeroImage = fs.existsSync(path.join(process.cwd(), "public", site.heroImage));

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />

      {/* Hero — عکس پس‌زمینه: فایل را در public/hero-bg.jpg بگذارید (مسیر در site.heroImage) */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-brand-700 text-white">
        {hasHeroImage && (
          <>
            <Image src={site.heroImage} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900/90 via-navy-900/70 to-navy-900/50 md:bg-gradient-to-l md:from-navy-900/85 md:via-navy-900/65 md:to-navy-900/30" />
          </>
        )}
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20 md:py-28">
          <Reveal className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
              <ShieldCheck className="size-4" aria-hidden /> بیش از {fa(site.years)} سال تجربه در تهران
            </p>
            <h1 className="text-[1.65rem] font-extrabold leading-[2.4rem] sm:text-4xl sm:leading-[3.2rem] md:text-5xl md:leading-[3.8rem]">
              نصب دوربین مداربسته و دزدگیر در تهران؛ <span className="text-brand-100">{site.tagline}</span>
            </h1>
            <p className="mt-5 text-sm leading-8 text-white/80 sm:text-base">
              نصب و راه‌اندازی دوربین و سیستم‌های حفاظتی با تکیه بر تجربه، انتخاب درست تجهیزات و اجرای اصولی. بازدید و مشاوره اولیه رایگان است.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-navy-900 shadow-card transition hover:bg-brand-50 active:scale-[.98]">
                <Phone className="size-4" aria-hidden /> درخواست مشاوره و تماس
              </a>
              <Link href="#services" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 text-sm font-bold transition hover:bg-white/10">
                مشاهده خدمات <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <p className="text-xs font-bold text-brand-600">خدمات تخصصی</p>
          <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">راهکارهای امنیتی متناسب با نیاز شما</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.id} delay={i * 0.05}>
                <a href={`tel:${site.phone}`} className="group block h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand-100">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><Icon className="size-5" aria-hidden /></span>
                  <h3 className="mt-4 text-base font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">دریافت مشاوره <ArrowLeft className="size-3.5 transition group-hover:-translate-x-1" aria-hidden /></span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Areas */}
      <section id="areas" className="bg-brand-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <p className="text-xs font-bold text-brand-600">خدمات در محدوده تهران</p>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">نصب دوربین مداربسته در مناطق مختلف تهران</h2>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">محله خود را از میان {fa(locations.length)} محله انتخاب کنید و اطلاعات اختصاصی همان منطقه را ببینید.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {regionOrder.map((r, i) => (
              <Reveal key={r} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                  <h3 className="text-lg font-extrabold"><Link href={regionPath(r)} className="hover:text-brand-600">{regions[r].name}</Link></h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {byRegion(r).slice(0, 8).map((l) => (
                      <li key={l.slug}><Link href={locationPath(l)} className="inline-flex min-h-9 items-center rounded-lg bg-slate-50 px-3 text-xs font-medium transition hover:bg-brand-50 hover:text-brand-600">{l.name}</Link></li>
                    ))}
                  </ul>
                  <Link href={regionPath(r)} className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">همه {fa(byRegion(r).length)} محله <ArrowLeft className="size-3.5" aria-hidden /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-navy-900 py-10 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <div key={t.title} className="flex items-start gap-3"><ShieldCheck className="mt-1 size-5 shrink-0 text-brand-100" aria-hidden /><div><p className="text-sm font-bold">{t.title}</p><p className="mt-1 text-xs text-white/70">{t.text}</p></div></div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <p className="text-xs font-bold text-brand-600">درباره {site.name}</p>
          <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">نگاهی دقیق‌تر به امنیت محیط شما</h2>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600">ما در حوزه نصب و راه‌اندازی سیستم‌های حفاظتی و نظارتی فعالیت می‌کنیم. پیشنهاد هر پروژه بر اساس نوع ملک، نقاط پرخطر و بودجه شما تنظیم می‌شود، نه یک نسخه ثابت برای همه.</p>
          <ul className="mt-5 space-y-2 text-sm">
            {["طراحی سیستم متناسب با ملک", "ارائه پیش‌فاکتور شفاف قبل از اجرا", "نصب اصولی و سیم‌کشی تمیز", "آموزش مشاهده روی موبایل و پشتیبانی پس از نصب"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="size-4 text-emerald-600" aria-hidden />{t}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* FAQ + CTA */}
      <section id="faq" className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="mb-2 text-xl font-extrabold">سوالات متداول</h2>
          <Faq items={faqs} />
        </Reveal>
        <Reveal delay={0.1} className="rounded-2xl bg-navy-900 p-6 text-white">
          <h2 className="text-xl font-extrabold leading-9">برای انتخاب راهکار مناسب با ما در ارتباط باشید</h2>
          <p className="mb-5 mt-2 text-sm leading-7 text-white/70">نوع پروژه و محدوده خود را بگویید تا درباره خدمات مورد نیاز راهنمایی کنیم.</p>
          <LeadForm source="footer-cta" dark />
          <address className="mt-5 border-t border-white/10 pt-4 text-xs not-italic leading-7 text-white/70">{site.address}</address>
        </Reveal>
      </section>
    </>
  );
}
