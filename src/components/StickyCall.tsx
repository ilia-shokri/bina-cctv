import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site-data";

export function StickyCall() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-100 bg-white/95 p-3 backdrop-blur md:hidden">
      <a href={`tel:${site.phone}`} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 text-sm font-bold text-white"><Phone className="size-4" aria-hidden /> تماس فوری</a>
      <a href={`https://wa.me/${site.whatsapp}`} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-bold text-white"><MessageCircle className="size-4" aria-hidden /> واتساپ</a>
    </div>
  );
}
