"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { img } from "@/lib/img";
import { useCart } from "@/lib/contexts";
import { IconBag, IconCheck, IconGamepad, IconHeadphones, IconCpu } from "./Icons";
import { Price, Stars } from "./ui";

const typeIcon = {
  game: IconGamepad,
  console: IconCpu,
  gear: IconHeadphones,
};

export function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const { add, has, mounted } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = mounted && has(p.slug);
  const TypeIcon = typeIcon[p.type];
  const off = p.oldPrice
    ? Math.round((1 - p.price / p.oldPrice) * 100)
    : 0;

  return (
    <div
      className="card card-hover group relative overflow-hidden flex flex-col"
      style={{ ["--from" as string]: p.from, ["--to" as string]: p.to }}
    >
      {/* cover */}
      <Link
        href={`/store/${p.slug}`}
        className="relative block aspect-[3/4] overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img(p.cover)}
          alt={p.titleFa}
          loading={index < 4 ? "eager" : "lazy"}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
        {/* badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5">
          {p.badge && (
            <span className="px-2.5 py-1 rounded-lg text-[0.68rem] font-extrabold text-accink bg-acc shadow-lg">
              {p.badge}
            </span>
          )}
          {off > 0 && (
            <span className="px-2.5 py-1 rounded-lg text-[0.68rem] font-extrabold bg-red-500 text-white shadow-lg">
              {off.toLocaleString("fa-IR")}٪ تخفیف
            </span>
          )}
        </div>
        <div className="absolute top-3 end-3 w-8 h-8 rounded-lg glass grid place-items-center text-white/90">
          <TypeIcon size={16} />
        </div>
        {/* hover overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 translate-y-2 opacity-95">
          <div className="flex items-center justify-between gap-2">
            <span className="font-en font-bold text-white text-sm tracking-wider">
              {p.title}
            </span>
            <span className="flex items-center gap-1 text-white/90 text-xs">
              <Stars value={p.rating} size={12} />
            </span>
          </div>
          {p.genre && (
            <div className="mt-1 text-white/70 text-xs">{p.genre}</div>
          )}
        </div>
        {/* gradient glow line */}
        <div
          className="absolute inset-x-0 bottom-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: `linear-gradient(90deg, ${p.from}, ${p.to})` }}
        />
      </Link>

      {/* body */}
      <div className="p-3.5 sm:p-4 flex flex-col gap-2.5 sm:gap-3 flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-[0.85rem] sm:text-[0.95rem] truncate">
            {p.titleFa}
          </h3>
        </div>
        <p className="text-dim text-[0.7rem] sm:text-xs leading-5 sm:leading-6 line-clamp-2 flex-1">
          {p.short}
        </p>
        <div className="flex items-center justify-between gap-2">
          <Price value={p.price} old={p.oldPrice} />
          <button
            onClick={() => {
              if (inCart && added) return;
              add(p.slug);
              setAdded(true);
              setTimeout(() => setAdded(false), 1400);
            }}
            aria-label="افزودن به سبد"
            className={`w-11 h-11 sm:w-10 sm:h-10 rounded-xl grid place-items-center transition-all shrink-0 ${
              inCart
                ? "bg-acc/15 text-acc border border-acc/40"
                : "bg-card2 text-dim hover:text-acc hover:border-acc/40 border border-line"
            }`}
          >
            {added && inCart ? <IconCheck size={18} /> : <IconBag size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
