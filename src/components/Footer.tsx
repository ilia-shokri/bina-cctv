import Link from "next/link";
import { regionOrder, regions, site } from "@/data/site-data";
import { regionPath } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-navy-900 pb-24 pt-12 text-white md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">{site.name}</p>
          <p className="mt-3 text-sm leading-7 text-white/70">{site.description}</p>
        </div>
        <nav aria-label="مناطق">
          <p className="mb-3 text-sm font-bold">مناطق تحت پوشش</p>
          <ul className="space-y-2 text-sm text-white/70">
            {regionOrder.map((r) => <li key={r}><Link className="hover:text-white" href={regionPath(r)}>{regions[r].title}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-sm font-bold">تماس با ما</p>
          <a href={`tel:${site.phone}`} dir="ltr" className="inline-block min-h-11 text-sm text-white/80 hover:text-white">{site.phoneDisplay}</a>
          <address className="mt-2 text-sm not-italic leading-7 text-white/70">{site.address}</address>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-xs text-white/50">© {site.name}؛ تمامی حقوق محفوظ است.</p>
    </footer>
  );
}
