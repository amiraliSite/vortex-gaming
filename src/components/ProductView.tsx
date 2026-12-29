"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { bySlug } from "@/lib/products";
import { img } from "@/lib/img";
import { useCart } from "@/lib/contexts";
import { Price, Stars } from "./ui";
import { toFa } from "@/lib/format";
import {
  IconArrowLeft,
  IconBag,
  IconCheck,
  IconChevronLeft,
  IconGift,
  IconShield,
  IconTruck,
  IconZap,
} from "./Icons";

export function ProductView({ slug }: { slug: string }) {
  const p = bySlug(slug);
  const router = useRouter();
  const { add, has, setOpen, mounted } = useCart();
  if (!p) return null;

  const inCart = mounted && has(p.slug);
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  return (
    <div className="wrap pt-24 md:pt-28 pb-28 lg:pb-8 px-4 sm:px-5">
      {/* breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-dim flex-wrap">
        <Link href="/" className="hover:text-acc transition-colors">
          خانه
        </Link>
        <IconChevronLeft size={13} />
        <Link href="/store" className="hover:text-acc transition-colors">
          فروشگاه
        </Link>
        <IconChevronLeft size={13} />
        <span className="text-ink font-semibold">{p.titleFa}</span>
      </nav>

      <div className="mt-5 md:mt-7 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12">
        {/* cover */}
        <div className="relative">
          <div className="lg:sticky lg:top-24">
            <div
              className="absolute -inset-5 rounded-[2rem] blur-3xl opacity-40"
              style={{
                background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
              }}
            />
            <div className="relative rounded-[1.5rem] overflow-hidden border border-line shadow-2xl anim-pop">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img(p.cover)}
                alt={p.titleFa}
                className="w-full object-cover aspect-[4/3] sm:aspect-[3/4]"
              />
              {off > 0 && (
                <span className="absolute top-4 start-4 px-3 py-1.5 rounded-xl bg-red-500 text-white text-xs font-extrabold shadow-xl">
                  {toFa(off)}٪ تخفیف ویژه
                </span>
              )}
              {p.badge && (
                <span className="absolute top-4 end-4 px-3 py-1.5 rounded-xl bg-acc text-accink text-xs font-extrabold shadow-xl">
                  {p.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* info */}
        <div>
          <div className="font-en font-extrabold text-sm md:text-base tracking-[0.2em] text-acc">
            {p.title}
          </div>
          <h1 className="mt-2 text-3xl md:text-[2.5rem] font-extrabold leading-tight">
            {p.titleFa}
          </h1>
          <p className="mt-3 text-dim">{p.short}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Stars value={p.rating} />
            <span className="text-sm font-bold">{toFa(p.rating)}</span>
            <span className="text-dim text-sm">/ ۵</span>
            {p.genre && <span className="chip chip-acc">{p.genre}</span>}
            {p.platforms.map((pl) => (
              <span key={pl} className="chip">
                {pl}
              </span>
            ))}
          </div>

          <div className="divider-glow my-7" />

          {/* description */}
          <p className="leading-8 text-ink/90">{p.desc}</p>

          {/* features */}
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {p.features.map((f) => (
              <div
                key={f}
                className="flex items-start gap-2.5 text-sm leading-7 bg-card border border-line rounded-xl px-4 py-3"
              >
                <IconCheck size={17} className="text-acc shrink-0 mt-1" />
                <span>{f}</span>
              </div>
            ))}
          </div>

          {/* specs */}
          <div className="mt-7 card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-line font-extrabold text-sm flex items-center gap-2">
              <IconZap size={17} className="text-acc" /> مشخصات
            </div>
            <dl className="text-sm">
              {p.specs.map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex items-center justify-between gap-4 px-5 py-3 ${
                    i % 2 === 0 ? "bg-card2/50" : ""
                  }`}
                >
                  <dt className="text-dim shrink-0">{k}</dt>
                  <dd className="font-bold text-end">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* buy box */}
          <div className="mt-7 card p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1">
              <Price value={p.price} old={p.oldPrice} big />
              {off > 0 && (
                <div className="mt-1.5 text-xs text-dim">
                  سود تو از این خرید: {toFa((p.oldPrice || 0) - p.price)} تومان
                </div>
              )}
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.7rem] text-dim">
                <span className="flex items-center gap-1.5">
                  <IconShield size={14} className="text-acc" /> ضمانت اصالت
                </span>
                <span className="flex items-center gap-1.5">
                  <IconTruck size={14} className="text-acc" /> ارسال سریع
                </span>
                <span className="flex items-center gap-1.5">
                  <IconGift size={14} className="text-acc" /> کد VORTEX10 فعال
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3 w-full sm:w-auto">
              <button
                onClick={() => {
                  if (!inCart) add(p.slug);
                  setOpen(true);
                }}
                className="btn-ghost py-3!"
              >
                <IconBag size={18} />
                {inCart ? "در سبد خریدت هست" : "افزودن به سبد"}
              </button>
              <button
                onClick={() => {
                  if (!inCart) add(p.slug);
                  router.push("/checkout");
                }}
                className="btn-acc py-3!"
              >
                <IconZap size={18} /> خرید سریع
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs">
            <Link
              href="/store"
              className="flex items-center gap-1.5 text-dim hover:text-acc transition-colors"
            >
              <IconArrowLeft size={16} /> بازگشت به فروشگاه
            </Link>
          </div>
        </div>
      </div>

      {/* sticky mobile buy bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-bg2/97 backdrop-blur-md border-t border-line shadow-[0_-10px_30px_rgba(0,0,0,0.35)] px-4 pt-3 pb-safe">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[0.65rem] text-dim truncate">{p.titleFa}</div>
            <div className="font-extrabold text-lg leading-tight">
              {toFa(p.price)}{" "}
              <span className="text-dim text-[0.65rem] font-medium">تومان</span>
            </div>
          </div>
          <button
            onClick={() => {
              if (!inCart) add(p.slug);
              setOpen(true);
            }}
            aria-label="افزودن به سبد"
            className="btn-ghost p-3! shrink-0"
          >
            <IconBag size={19} />
          </button>
          <button
            onClick={() => {
              if (!inCart) add(p.slug);
              router.push("/checkout");
            }}
            className="btn-acc py-3! px-5! shrink-0"
          >
            <IconZap size={18} /> خرید سریع
          </button>
        </div>
      </div>
    </div>
  );
}
