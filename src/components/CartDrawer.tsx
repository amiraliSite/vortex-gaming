"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, useCart } from "@/lib/contexts";
import { bySlug } from "@/lib/products";
import { img } from "@/lib/img";
import {
  IconArrowLeft,
  IconBag,
  IconMinus,
  IconPlus,
  IconTrash,
  IconX,
} from "./Icons";
import { toFa } from "@/lib/format";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, count, mounted } =
    useCart();
  const { user } = useAuth();
  const router = useRouter();

  if (!mounted) return null;

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm anim-fade"
            onClick={() => setOpen(false)}
          />
          <aside className="slide-from-left absolute inset-y-0 end-0 w-full max-w-md bg-bg2 border-s border-line flex flex-col shadow-2xl">
            {/* header */}
            <div className="flex items-center justify-between p-5 border-b border-line">
              <h3 className="font-extrabold text-lg flex items-center gap-2">
                <IconBag className="text-acc" /> سبد خرید
                {count > 0 && (
                  <span className="text-xs bg-acc/15 text-acc px-2 py-0.5 rounded-lg">
                    {toFa(count)} قلم
                  </span>
                )}
              </h3>
              <button
                onClick={() => setOpen(false)}
                aria-label="بستن"
                className="w-10 h-10 rounded-xl grid place-items-center text-dim hover:text-ink hover:bg-card2"
              >
                <IconX />
              </button>
            </div>

            {/* items */}
            {items.length === 0 ? (
              <div className="flex-1 grid place-items-center p-8">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-3xl bg-card2 grid place-items-center mx-auto text-dim">
                    <IconBag size={34} />
                  </div>
                  <p className="mt-5 font-bold">سبد خریدت خالیه</p>
                  <p className="mt-2 text-sm text-dim leading-6">
                    هنوز هیچ بازی یا دستگاهی انتخاب نکردی.
                  </p>
                  <Link
                    href="/store"
                    onClick={() => setOpen(false)}
                    className="btn-acc mt-6"
                  >
                    رفتن به فروشگاه <IconArrowLeft size={17} />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {items.map((it) => {
                    const p = bySlug(it.slug);
                    if (!p) return null;
                    return (
                      <div
                        key={it.slug}
                        className="anim-pop flex gap-3 bg-card border border-line rounded-2xl p-3"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img(p.cover)}
                          alt={p.titleFa}
                          className="w-20 h-24 object-cover rounded-xl"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-extrabold text-sm truncate">
                                {p.titleFa}
                              </div>
                              <div className="font-en text-[0.65rem] text-dim tracking-wider truncate">
                                {p.title}
                              </div>
                            </div>
                            <button
                              onClick={() => remove(it.slug)}
                              aria-label="حذف"
                              className="text-dim hover:text-red-400 transition-colors shrink-0"
                            >
                              <IconTrash size={16} />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-2.5">
                            <div className="flex items-center gap-1 bg-card2 rounded-lg border border-line">
                              <button
                                onClick={() => setQty(it.slug, it.qty + 1)}
                                aria-label="افزایش"
                                className="w-8 h-8 grid place-items-center text-dim hover:text-acc"
                              >
                                <IconPlus size={14} />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">
                                {toFa(it.qty)}
                              </span>
                              <button
                                onClick={() =>
                                  it.qty > 1
                                    ? setQty(it.slug, it.qty - 1)
                                    : remove(it.slug)
                                }
                                aria-label="کاهش"
                                className="w-8 h-8 grid place-items-center text-dim hover:text-acc"
                              >
                                <IconMinus size={14} />
                              </button>
                            </div>
                            <div className="text-sm font-extrabold">
                              {toFa(p.price * it.qty)}
                              <span className="text-dim text-[0.65rem] font-medium mr-1">
                                تومان
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* footer */}
                <div className="p-5 border-t border-line bg-card/50 pb-safe">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-dim text-sm">جمع کل</span>
                    <span className="font-extrabold text-xl">
                      {toFa(total)}
                      <span className="text-dim text-xs font-medium mr-1">
                        تومان
                      </span>
                    </span>
                  </div>
                  <p className="text-[0.7rem] text-dim mb-4">
                    {user
                      ? `${user.name} عزیز، پرداخت امن از درگاه ورتکس انجام می‌شود.`
                      : "برای ادامهٔ خرید باید وارد حساب کاربری بشوی."}
                  </p>
                  <button
                    onClick={() => {
                      setOpen(false);
                      router.push("/checkout");
                    }}
                    className="btn-acc w-full"
                  >
                    تسویه حساب و پرداخت <IconArrowLeft size={17} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
