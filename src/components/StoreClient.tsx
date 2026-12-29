"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { GENRES, products, TYPE_LABELS } from "@/lib/products";
import type { ProductType } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { toFa } from "@/lib/format";
import { IconCheck, IconSearch, IconX } from "./Icons";

type Tab = "all" | ProductType;
type Sort = "pop" | "cheap" | "expensive" | "new";

const tabs: { key: Tab; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "game", label: "بازی‌ها" },
  { key: "console", label: "کنسول و سخت‌افزار" },
  { key: "gear", label: "اکسسوری" },
];

const sorts: { key: Sort; label: string }[] = [
  { key: "pop", label: "محبوب‌ترین" },
  { key: "cheap", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
  { key: "new", label: "جدیدترین" },
];

export function StoreClient() {
  const params = useSearchParams();
  const initTab = (params.get("tab") as Tab) || "all";
  const initGenre = params.get("genre") || "";

  const [tab, setTab] = useState<Tab>(
    tabs.some((t) => t.key === initTab) ? initTab : "all"
  );
  const [genre, setGenre] = useState(initGenre);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("pop");

  const list = useMemo(() => {
    let out = [...products];
    if (tab !== "all") out = out.filter((p) => p.type === tab);
    if (genre) out = out.filter((p) => p.genre === genre);
    const q = query.trim();
    if (q) {
      out = out.filter(
        (p) =>
          p.title.toLowerCase().includes(q.toLowerCase()) ||
          p.titleFa.includes(q) ||
          (p.genre && p.genre.includes(q))
      );
    }
    switch (sort) {
      case "cheap":
        out.sort((a, b) => a.price - b.price);
        break;
      case "expensive":
        out.sort((a, b) => b.price - a.price);
        break;
      case "new":
        out.sort((a, b) => b.releaseIndex - a.releaseIndex);
        break;
      default:
        out.sort((a, b) => b.rating - a.rating);
    }
    return out;
  }, [tab, genre, query, sort]);

  const showGenres = tab === "all" || tab === "game";

  return (
    <div className="wrap pt-24 md:pt-28 pb-20 px-4 sm:px-5">
      {/* header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-acc" />
            <span className="text-acc text-sm font-bold">فروشگاه ورتکس</span>
          </div>
          <h1 className="mt-3 text-[1.7rem] sm:text-3xl md:text-[2.6rem] font-extrabold leading-snug">
            هر چیزی که برای <span className="grad-text">گیم</span> لازم داری
          </h1>
          <p className="mt-3 text-dim text-sm md:text-base leading-7 md:leading-8 max-w-xl">
            {toFa(products.length)} محصول رسمی — بازی‌های انحصاری ورتکس، کنسول‌های
            Xbox Series و اکسسوری‌های حرفه‌ای، همه با ضمانت اصالت.
          </p>
        </div>
        {/* search */}
        <div className="relative w-full sm:w-80">
          <IconSearch
            size={18}
            className="absolute top-1/2 -translate-y-1/2 start-4 text-dim pointer-events-none"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در بازی‌ها و محصولات..."
            className="field ps-12! pe-10!"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="پاک کردن"
              className="absolute top-1/2 -translate-y-1/2 end-3 text-dim hover:text-ink"
            >
              <IconX size={16} />
            </button>
          )}
        </div>
      </div>

      {/* tabs + sort */}
      <div className="mt-7 md:mt-9 flex flex-wrap items-center gap-2">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap md:overflow-visible">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-3 md:py-2.5 rounded-xl text-sm font-bold transition-all border shrink-0 whitespace-nowrap ${
                tab === t.key
                  ? "bg-acc text-accink border-transparent shadow-lg"
                  : "border-line text-dim hover:text-ink hover:border-acc/40 bg-card2/60"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="w-full md:w-auto md:ms-auto flex items-center gap-2 mt-1 md:mt-0">
          <span className="text-xs text-dim hidden sm:block shrink-0">مرتب‌سازی:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="field py-3 md:py-2.5 flex-1 md:flex-none text-sm bg-card2 border-line"
          >
            {sorts.map((s) => (
              <option key={s.key} value={s.key} className="bg-card text-ink">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* genres */}
      {showGenres && (
        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
          <button
            onClick={() => setGenre("")}
            className={`chip py-2! px-4! cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
              genre === "" ? "chip-acc" : "hover:text-ink"
            }`}
          >
            همهٔ ژانرها
          </button>
          {GENRES.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(genre === g ? "" : g)}
              className={`chip py-2! px-4! cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                genre === g ? "chip-acc" : "hover:text-ink"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      {/* result count */}
      <div className="mt-5 text-sm text-dim">
        {toFa(list.length)} محصول {genre && <>در ژانر «{genre}»</>} پیدا شد
      </div>

      {/* grid */}
      {list.length ? (
        <div className="mt-5 grid gap-5 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-16 card p-14 text-center">
          <div className="w-16 h-16 rounded-2xl bg-card2 grid place-items-center mx-auto text-dim">
            <IconSearch size={26} />
          </div>
          <p className="mt-5 font-bold">چیزی پیدا نشد!</p>
          <p className="mt-2 text-sm text-dim">
            عبارت دیگری را جستجو کن یا فیلترها را بردار.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setGenre("");
              setTab("all");
            }}
            className="btn-ghost mt-6"
          >
            حذف همهٔ فیلترها
          </button>
        </div>
      )}

      {/* info strip */}
      <div className="mt-14 grid sm:grid-cols-3 gap-4">
        {[
          ["ضمانت اصالت", "تمام محصولات اورجینال و دارای گارانتی"],
          ["پرداخت امن", "پرداخت از طریق درگاه امن بانکی"],
          ["پشتیبانی ۲۴/۷", "تیم پشتیبانی فارسی‌زبان همیشه آنلاین"],
        ].map(([t, d]) => (
          <div key={t} className="card p-5 flex items-center gap-4">
            <span className="w-10 h-10 rounded-xl bg-acc/12 border border-acc/25 grid place-items-center text-acc shrink-0">
              <IconCheck size={18} />
            </span>
            <div>
              <div className="font-bold text-sm">{t}</div>
              <div className="text-xs text-dim mt-1">{d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
