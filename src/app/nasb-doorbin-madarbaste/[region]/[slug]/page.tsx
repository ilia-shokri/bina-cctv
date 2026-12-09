import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { locations, regions, site } from "@/data/site-data";
import { find, locationContent, locationPath, neighbours, phoneIntl, regionPath } from "@/lib/content";
import { Faq } from "@/components/Faq";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, Reveal } from "@/components/ui";

type P = { params: Promise<{ region: string; slug: string }> };
export const generateStaticParams = () => locations.map(({ region, slug }) => ({ region, slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { region, slug } = await params;
  const l = find(region, slug);
  if (!l) return {};
  const c = locationContent(l);
  return {
    title: { absolute: `${c.title} | ${site.name}` },
    description: c.description,
    alternates: { canonical: locationPath(l) },
    robots: l.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { title: c.h1, description: c.description, url: locationPath(l), locale: "fa_IR", type: "website" },
  };
}

export default async function LocationPage({ params }: P) {
  const { region, slug } = await params;
  const l = find(region, slug);
  if (!l) notFound();
  const c = locationContent(l);
  const near = neighbours(l);
  const url = `${site.url}${locationPath(l)}`;

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", name: c.h1, serviceType: "نصب دوربین مداربسته", provider: { "@type": "LocalBusiness", name: site.name, telephone: phoneIntl, address: site.address }, areaServed: { "@type": "Place", name: `${l.name}، تهران` }, url },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "خانه", item: site.url },
            { "@type": "ListItem", position: 2, name: c.regionName, item: `${site.url}${regionPath(l.region)}` },
            { "@type": "ListItem", position: 3, name: l.name, item: url } ] },
          { "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ],
      }} />

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <nav aria-label="مسیر" className="mb-4 text-xs text-slate-500">
              <Link href="/" className="hover:text-brand-600">خانه</Link> / <Link href={regionPath(l.region)} className="hover:text-brand-600">{c.regionName}</Link> / {l.name}
            </nav>
            <h1 className="text-3xl font-extrabold leading-snug md:text-4xl">{c.h1}</h1>
            {c.paragraphs.map((p) => <p key={p} className="mt-4 text-sm leading-8 text-slate-600 md:text-base">{p}</p>)}
            <a href={`tel:${site.phone}`} className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-brand-600 px-6 text-sm font-bold text-white shadow-card transition hover:bg-brand-700 active:scale-[.98]"><Phone className="size-4" aria-hidden /> تماس برای مشاوره رایگان</a>
          </div>
          <div className="self-start rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
            <p className="mb-4 font-extrabold">شماره بدهید، تماس می‌گیریم</p>
            <LeadForm source={`loc-${l.slug}`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <Reveal>
          <h2 className="text-xl font-extrabold">راهکار پیشنهادی برای {c.typeLabel} در {l.name}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {c.gear.map((g) => <li key={g} className="flex items-start gap-2 rounded-xl border border-slate-100 bg-white p-4 text-sm shadow-card"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />{g}</li>)}
          </ul>
        </Reveal>
        <Reveal className="mt-12 max-w-3xl">
          <h2 className="mb-2 text-xl font-extrabold">سوالات رایج درباره نصب دوربین در {l.name}</h2>
          <Faq items={c.faq} />
        </Reveal>
        <Reveal className="mt-12">
          <h2 className="text-xl font-extrabold">نصب دوربین مداربسته در محله‌های نزدیک</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {near.map((n) => <li key={n.slug}><Link href={locationPath(n)} className="inline-flex min-h-10 items-center rounded-lg border border-slate-100 bg-white px-4 text-sm font-medium shadow-card transition hover:text-brand-600">نصب دوربین در {n.name}</Link></li>)}
            <li><Link href={regionPath(l.region)} className="inline-flex min-h-10 items-center rounded-lg bg-brand-50 px-4 text-sm font-bold text-brand-600">همه محله‌های {regions[l.region].name}</Link></li>
          </ul>
        </Reveal>
      </section>
    </>
  );
}
