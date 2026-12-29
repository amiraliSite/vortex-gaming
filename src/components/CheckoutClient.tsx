"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAuth, useCart } from "@/lib/contexts";
import { bySlug } from "@/lib/products";
import { img } from "@/lib/img";
import { toFa } from "@/lib/format";
import {
  IconArrowLeft,
  IconBag,
  IconCard,
  IconCheckCircle,
  IconLock,
  IconShield,
  IconWallet,
} from "./Icons";

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        dur: 2.2 + Math.random() * 1.6,
        color: ["var(--acc)", "var(--acc2)", "#ffd166", "#ff6b9d", "#7cf5b8"][i % 5],
        size: 6 + Math.random() * 7,
      })),
    []
  );
  return (
    <>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="anim-confetti"
          style={{
            left: `${p.left}%`,
            background: p.color,
            width: p.size,
            height: p.size * 1.7,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </>
  );
}

export function CheckoutClient() {
  const router = useRouter();
  const { user, mounted: authMounted } = useAuth();
  const { items, total, clear, setQty, mounted: cartMounted } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [payMethod, setPayMethod] = useState<"wallet" | "card">("card");
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  // login gate
  useEffect(() => {
    if (authMounted && !user) router.replace("/login?next=/checkout");
  }, [authMounted, user, router]);

  const discount = applied ? Math.round(total * 0.1) : 0;
  const payable = total - discount;

  if (!authMounted || !cartMounted) {
    return (
      <div className="min-h-[70vh] grid place-items-center text-dim pt-24">
        در حال بررسی حساب...
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-[85vh] grid place-items-center px-5 relative overflow-hidden pt-24">
        <Confetti />
        <div className="anim-pop text-center max-w-lg relative z-10">
          <span className="inline-grid place-items-center w-24 h-24 rounded-full bg-acc text-accink shadow-2xl anim-glow">
            <IconCheckCircle size={46} />
          </span>
          <h1 className="mt-8 text-3xl md:text-4xl font-extrabold">
            سفارشت <span className="grad-text">ثبت شد!</span>
          </h1>
          <p className="mt-4 text-dim leading-8">
            {user?.name} عزیز، پرداخت با موفقیت انجام شد. کد رهگیری سفارش:
          </p>
          <div className="mt-4 font-en font-extrabold text-2xl tracking-[0.2em] text-acc">
            {done}
          </div>
          <div className="mt-6 chip chip-acc mx-auto text-xs!">
            <IconBag size={13} /> رسید خرید به حساب کاربری‌ات ارسال شد
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/store" className="btn-acc">
              ادامهٔ خرید <IconArrowLeft size={18} />
            </Link>
            <Link href="/" className="btn-ghost">
              صفحهٔ اصلی
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null; // redirecting to login

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] grid place-items-center px-5 pt-24">
        <div className="text-center">
          <div className="w-20 h-20 rounded-3xl bg-card2 grid place-items-center mx-auto text-dim">
            <IconBag size={32} />
          </div>
          <h1 className="mt-6 text-2xl font-extrabold">سبد خریدت خالیه!</h1>
          <p className="mt-3 text-dim leading-7">
            برای تسویه حساب، اول چند تا بازی انتخاب کن.
          </p>
          <Link href="/store" className="btn-acc mt-7">
            رفتن به فروشگاه <IconArrowLeft size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap pt-24 md:pt-28 pb-20 px-4 sm:px-5">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-acc" />
        <span className="text-acc text-sm font-bold">پرداخت امن</span>
      </div>
      <h1 className="mt-3 text-3xl md:text-[2.5rem] font-extrabold">
        تسویه <span className="grad-text">حساب</span>
      </h1>
      <p className="mt-3 text-dim">
        {user.name} عزیز، خلاصهٔ سفارشت را بررسی کن و پرداخت را انجام بده.
      </p>

      <div className="mt-10 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8">
        {/* items + payment */}
        <div className="space-y-6">
          <div className="card p-5 md:p-6">
            <h3 className="font-extrabold flex items-center gap-2 mb-4">
              <IconBag size={18} className="text-acc" /> اقلام سفارش
            </h3>
            <div className="space-y-3">
              {items.map((it) => {
                const p = bySlug(it.slug);
                if (!p) return null;
                return (
                  <div
                    key={it.slug}
                    className="flex items-center gap-4 bg-card2/60 border border-line rounded-2xl p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img(p.cover)}
                      alt={p.titleFa}
                      className="w-16 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm truncate">{p.titleFa}</div>
                      <div className="font-en text-[0.65rem] text-dim tracking-wider truncate">
                        {p.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-card rounded-lg border border-line px-1">
                      <button
                        onClick={() => setQty(it.slug, it.qty + 1)}
                        aria-label="افزایش"
                        className="w-8 h-8 grid place-items-center text-dim hover:text-acc"
                      >
                        +
                      </button>
                      <span className="w-6 text-center text-sm font-bold">
                        {toFa(it.qty)}
                      </span>
                      <button
                        onClick={() => setQty(it.slug, it.qty - 1)}
                        aria-label="کاهش"
                        className="w-8 h-8 grid place-items-center text-dim hover:text-acc"
                      >
                        −
                      </button>
                    </div>
                    <div className="font-extrabold text-sm whitespace-nowrap">
                      {toFa(p.price * it.qty)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* payment method */}
          <div className="card p-5 md:p-6">
            <h3 className="font-extrabold flex items-center gap-2 mb-4">
              <IconLock size={18} className="text-acc" /> روش پرداخت
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {(
                [
                  ["card", "کارت بانکی", "پرداخت از طریق درگاه امن بانکی", IconCard],
                  ["wallet", "کیف پول ورتکس", "موجودی: ۱٬۵۰۰٬۰۰۰ تومان", IconWallet],
                ] as const
              ).map(([k, t, d, I]) => (
                <button
                  key={k}
                  onClick={() => setPayMethod(k)}
                  className={`text-start p-4 rounded-2xl border transition-all ${
                    payMethod === k
                      ? "border-acc/60 bg-acc/10 shadow-lg"
                      : "border-line bg-card2/50 hover:border-acc/30"
                  }`}
                >
                  <I size={22} className={payMethod === k ? "text-acc" : "text-dim"} />
                  <div className="mt-2.5 font-bold text-sm">{t}</div>
                  <div className="text-xs text-dim mt-1">{d}</div>
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-[0.7rem] text-dim">
              <IconShield size={14} className="text-acc" />
              اتصال شما رمزنگاری‌شده است؛ اطلاعات کارت هرگز ذخیره نمی‌شود.
            </div>
          </div>
        </div>

        {/* summary */}
        <div>
          <div className="lg:sticky lg:top-24 card p-5 md:p-6">
            <h3 className="font-extrabold flex items-center gap-2 mb-5">
              خلاصهٔ سفارش
            </h3>

            {/* discount code */}
            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="کد تخفیف داری؟"
                className="field py-2.5! text-sm"
                dir="ltr"
              />
              <button
                onClick={() => setApplied(code.trim().toUpperCase() === "VORTEX10")}
                className="btn-ghost py-2.5! px-4! text-sm shrink-0"
              >
                اعمال
              </button>
            </div>
            {applied && (
              <div className="anim-pop mt-2 text-xs text-acc bg-acc/10 border border-acc/30 rounded-lg px-3 py-2">
                کد VORTEX10 با موفقیت اعمال شد — ۱۰٪ تخفیف
              </div>
            )}
            {!applied && code && (
              <div className="mt-2 text-xs text-red-400">
                کد تخفیف معتبر نیست. (راهنمایی: VORTEX10)
              </div>
            )}

            <div className="divider-glow my-5" />

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-dim">جمع اقلام</dt>
                <dd className="font-bold">{toFa(total)} تومان</dd>
              </div>
              {applied && (
                <div className="flex justify-between text-acc">
                  <dt>تخفیف (۱۰٪)</dt>
                  <dd className="font-bold">− {toFa(discount)} تومان</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-dim">هزینهٔ ارسال</dt>
                <dd className="font-bold text-acc">رایگان</dd>
              </div>
            </dl>

            <div className="divider-glow my-5" />

            <div className="flex justify-between items-baseline">
              <span className="font-bold">مبلغ قابل پرداخت</span>
              <span className="font-extrabold text-2xl grad-text">
                {toFa(payable)}
                <span className="text-dim text-xs font-medium mr-1">تومان</span>
              </span>
            </div>

            <button
              onClick={() => {
                setPaying(true);
                setTimeout(() => {
                  const id =
                    "VTX-" +
                    Math.floor(100000 + Math.random() * 899999).toString();
                  setDone(id);
                  clear();
                  setPaying(false);
                }, 1600);
              }}
              disabled={paying}
              className="btn-acc w-full mt-6 py-4! text-base"
            >
              {paying ? (
                <>
                  <span className="w-5 h-5 rounded-full border-2 border-accink/40 border-t-accink animate-spin" />
                  در حال پردازش پرداخت...
                </>
              ) : (
                <>
                  <IconLock size={18} /> پرداخت {toFa(payable)} تومان
                </>
              )}
            </button>
            <p className="mt-4 text-center text-[0.68rem] text-dim leading-5">
              این یک درگاه نمایشی است و هیچ پرداخت واقعی انجام نمی‌شود.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
