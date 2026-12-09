import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { regionOrder, regions, type RegionId } from "@/data/site-data";
import { byRegion, fa, locationPath } from "@/lib/content";
import { JsonLd } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";

type P = { params: Promise<{ region: string }> };
export const generateStaticParams = () => regionOrder.map((region) => ({ region }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { region } = await params;
  const r = regions[region as RegionId];
  if (!r) return {};
  return {
    title: `${r.title} | قیمت و مشاوره رایگان`,
    description: `${r.title} و دزدگیر اماکن در ${fa(byRegion(region as RegionId).length)} محله. بازدید و مشاوره رایگان.`,
    alternates: { canonical: `/nasb-doorbin-madarbaste/${region}` },
  };
}

export default async function RegionPage({ params }: P) {
  const { region } = await params;
  const r = regions[region as RegionId];
  if (!r) notFound();
  const list = byRegion(region as RegionId);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "خانه", item: "/" }, { "@type": "ListItem", position: 2, name: r.name }] }} />
      <nav aria-label="مسیر" className="mb-4 text-xs text-slate-500"><Link href="/" className="hover:text-brand-600">خانه</Link> / {r.name}</nav>
      <h1 className="text-2xl font-extrabold md:text-4xl">{r.title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">{r.blurb}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((l) => (
          <li key={l.slug}><Link href={locationPath(l)} className="block rounded-xl border border-slate-100 bg-white p-4 text-sm font-bold shadow-card transition hover:-translate-y-0.5 hover:border-brand-100 hover:text-brand-600">نصب دوربین مداربسته در {l.name}</Link></li>
        ))}
      </ul>
      <div className="mt-12 max-w-md rounded-2xl border border-slate-100 bg-white p-6 shadow-card"><p className="mb-4 font-extrabold">مشاوره رایگان</p><LeadForm source={`region-${region}`} /></div>
    </div>
  );
}
