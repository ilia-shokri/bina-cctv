import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const phone = String(body?.phone ?? "");
  if (!/^09\d{9}$/.test(phone)) return NextResponse.json({ ok: false }, { status: 400 });
  const name = String(body?.name ?? "").slice(0, 80);
  const source = String(body?.source ?? "").slice(0, 80);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: `درخواست جدید\nنام: ${name || "-"}\nموبایل: ${phone}\nصفحه: ${source}` }),
    }).catch(() => {});
  } else {
    console.log("[lead]", { name, phone, source }); // TODO: اتصال به SMS/CRM
  }
  return NextResponse.json({ ok: true });
}
