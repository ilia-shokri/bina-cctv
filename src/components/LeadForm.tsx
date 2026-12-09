"use client";
import { useState } from "react";
import { Loader2, PhoneCall } from "lucide-react";

const mobileRe = /^09\d{9}$/;
const toEn = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));

export function LeadForm({ source = "home", dark = false }: { source?: string; dark?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "fail">("idle");

  const validate = (v: string) => (mobileRe.test(toEn(v)) ? "" : "شماره موبایل را به‌صورت ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const m = validate(phone);
    setErr(m);
    if (m) return;
    setState("loading");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, phone: toEn(phone), source }) });
      setState(res.ok ? "done" : "fail");
    } catch {
      setState("fail");
    }
  }

  if (state === "done")
    return <p role="status" className={`rounded-xl p-4 text-sm font-bold ${dark ? "bg-white/10 text-white" : "bg-emerald-50 text-emerald-700"}`}>درخواست شما ثبت شد. به‌زودی با شما تماس می‌گیریم.</p>;

  const field = `h-12 w-full rounded-xl border px-4 text-sm outline-none transition focus:ring-2 focus:ring-brand-500 ${dark ? "border-white/20 bg-white/10 text-white placeholder:text-white/50" : "border-slate-200 bg-white"}`;
  const label = `mb-1.5 block text-xs font-bold ${dark ? "text-white/80" : "text-slate-600"}`;

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div>
        <label htmlFor={`n-${source}`} className={label}>نام (اختیاری)</label>
        <input id={`n-${source}`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} placeholder="مثلاً رضا احمدی" />
      </div>
      <div>
        <label htmlFor={`p-${source}`} className={label}>شماره موبایل</label>
        <input
          id={`p-${source}`} inputMode="tel" dir="ltr" autoComplete="tel" value={phone} aria-invalid={!!err} aria-describedby={err ? `e-${source}` : undefined}
          onChange={(e) => { setPhone(e.target.value); if (err) setErr(""); }}
          onBlur={() => phone && setErr(validate(phone))}
          className={`${field} text-end`} placeholder="09123456789"
        />
        {err && <p id={`e-${source}`} className="mt-1.5 text-xs font-medium text-rose-500">{err}</p>}
      </div>
      <button type="submit" disabled={state === "loading"} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 text-sm font-bold text-white transition hover:bg-brand-700 active:scale-[.98] disabled:opacity-70">
        {state === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <PhoneCall className="size-4" aria-hidden />}
        تماس بگیرید، مشاوره رایگان
      </button>
      {state === "fail" && <p role="alert" className="text-xs text-rose-500">ارسال انجام نشد. لطفاً دوباره تلاش کنید یا تماس بگیرید.</p>}
    </form>
  );
}
