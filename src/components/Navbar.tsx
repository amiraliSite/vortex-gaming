"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ACCENTS, useAuth, useCart, useTheme } from "@/lib/contexts";
import {
  IconBag,
  IconGamepad,
  IconMoon,
  IconPalette,
  IconSun,
  IconUser,
  IconX,
  IconMenu,
  IconLogout,
} from "./Icons";
import { Logo } from "./ui";

const LINKS = [
  { href: "/", label: "خانه" },
  { href: "/store", label: "فروشگاه" },
  { href: "/about", label: "درباره ورتکس" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const { user, logout, mounted: authMounted } = useAuth();
  const { count, setOpen, mounted: cartMounted } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setPaletteOpen(false);
    setUserOpen(false);
  }, [pathname]);

  // close popovers on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
        setUserOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="wrap flex items-center justify-between h-16 md:h-[4.5rem] px-4 md:px-6">
          {/* brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="transition-transform duration-300 group-hover:rotate-[30deg]">
              <Logo size={36} />
            </span>
            <span className="leading-none">
              <span className="font-en font-extrabold text-lg md:text-xl tracking-wider block">
                VORTEX
              </span>
              <span className="text-[0.62rem] text-dim tracking-[0.3em]">
                GAMING
              </span>
            </span>
          </Link>

          {/* desktop links */}
          <nav className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => {
              const active =
                l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-4 py-2 rounded-xl text-[0.95rem] font-semibold transition-colors ${
                    active
                      ? "text-acc bg-acc/10"
                      : "text-dim hover:text-ink hover:bg-card2"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* actions */}
          <div className="flex items-center gap-1 md:gap-2" ref={popRef}>
            {/* accent palette */}
            <div className="relative">
              <button
                onClick={() => {
                  setPaletteOpen((v) => !v);
                  setUserOpen(false);
                }}
                aria-label="انتخاب رنگ تم"
                className="w-11 h-11 md:w-10 md:h-10 rounded-xl grid place-items-center text-dim hover:text-acc hover:bg-card2 transition-colors"
              >
                <IconPalette />
              </button>
              {paletteOpen && (
                <div className="anim-pop rounded-2xl p-3.5 shadow-2xl border border-line bg-card2/95 backdrop-blur-xl fixed inset-x-3 top-[4.5rem] z-[80] md:absolute md:inset-x-auto md:top-12 md:end-0 md:w-60 md:p-3">
                  <div className="text-xs font-bold text-dim mb-2.5 px-1">
                    رنگ نئونِ تو را انتخاب کن
                  </div>
                  <div className="grid grid-cols-5 gap-2.5 md:gap-2">
                    {ACCENTS.map((a) => (
                      <button
                        key={a.key}
                        onClick={() => setAccent(a.key)}
                        title={a.label}
                        aria-label={a.label}
                        className="aspect-square rounded-full transition-transform hover:scale-110 active:scale-95 min-h-11 md:min-h-0"
                        style={{
                          background: `linear-gradient(135deg, ${a.color}, ${a.color}88)`,
                          boxShadow: `0 4px 14px ${a.color}66`,
                          ...(accent === a.key
                            ? ({
                                outline: `2px solid ${a.color}`,
                                outlineOffset: "2px",
                              } as React.CSSProperties)
                            : {}),
                        }}
                      />
                    ))}
                  </div>
                  <div className="text-[0.68rem] text-dim mt-3 leading-5 px-1">
                    {ACCENTS.find((a) => a.key === accent)?.label} فعال است
                  </div>
                </div>
              )}
            </div>

            {/* dark / light */}
            <button
              onClick={toggleTheme}
              aria-label="حالت روز و شب"
              className="w-11 h-11 md:w-10 md:h-10 rounded-xl grid place-items-center text-dim hover:text-acc hover:bg-card2 transition-colors"
            >
              {theme === "dark" ? <IconSun /> : <IconMoon />}
            </button>

            {/* cart */}
            <button
              onClick={() => setOpen(true)}
              aria-label="سبد خرید"
              className="relative w-11 h-11 md:w-10 md:h-10 rounded-xl grid place-items-center text-dim hover:text-acc hover:bg-card2 transition-colors"
            >
              <IconBag />
              {cartMounted && count > 0 && (
                <span className="absolute -top-0.5 -end-0.5 min-w-5 h-5 px-1 rounded-full bg-acc text-accink text-[0.68rem] font-extrabold grid place-items-center anim-pop">
                  {count.toLocaleString("fa-IR")}
                </span>
              )}
            </button>

            {/* user */}
            {authMounted && user ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setUserOpen((v) => !v);
                    setPaletteOpen(false);
                  }}
                  className="flex items-center gap-2 ps-1.5 pe-3 h-10 rounded-xl bg-acc/10 border border-acc/30 text-acc font-bold text-sm hover:bg-acc/15 transition-colors"
                >
                  <span className="w-7 h-7 rounded-lg bg-acc text-accink grid place-items-center font-extrabold">
                    {user.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline max-w-24 truncate">
                    {user.name}
                  </span>
                </button>
                {userOpen && (
                  <div className="anim-pop absolute top-12 end-0 glass rounded-2xl p-2 w-44 shadow-2xl">
                    <Link
                      href="/checkout"
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-card2 transition-colors"
                    >
                      <IconBag size={17} /> تسویه حساب
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <IconLogout size={17} /> خروج از حساب
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex btn-acc py-2! px-4! text-sm"
              >
                <IconUser size={17} /> ورود / ثبت‌نام
              </Link>
            )}

            {/* mobile burger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="منو"
              className="md:hidden w-11 h-11 rounded-xl grid place-items-center text-ink hover:text-acc hover:bg-card2 transition-colors"
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm anim-fade"
            onClick={() => setMobileOpen(false)}
          />
          <div className="slide-from-right absolute inset-y-0 start-0 w-[86%] max-w-xs bg-bg2 border-e border-line flex flex-col pb-safe">
            <div className="flex items-center justify-between p-4 border-b border-line">
              <div className="flex items-center gap-2">
                <Logo size={32} />
                <span className="font-en font-extrabold">VORTEX</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="بستن"
                className="w-11 h-11 rounded-xl grid place-items-center text-dim hover:text-ink hover:bg-card2"
              >
                <IconX />
              </button>
            </div>
            <nav className="p-4 flex flex-col gap-1.5">
              {LINKS.map((l) => {
                const active =
                  l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`px-4 py-3.5 rounded-xl font-bold text-base ${
                      active
                        ? "text-acc bg-acc/10"
                        : "text-ink hover:bg-card2"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              {authMounted && user ? (
                <div className="mt-2 flex items-center gap-3 card p-3.5">
                  <span className="w-10 h-10 rounded-xl bg-acc text-accink grid place-items-center font-extrabold shrink-0">
                    {user.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{user.name}</div>
                    <div className="text-[0.7rem] text-dim">وارد حساب شده‌ای</div>
                  </div>
                  <button
                    onClick={() => logout()}
                    aria-label="خروج از حساب"
                    className="ms-auto text-dim hover:text-red-400 transition-colors shrink-0"
                  >
                    <IconLogout size={19} />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="mt-2 btn-acc w-full py-3.5!"
                  onClick={() => setMobileOpen(false)}
                >
                  <IconUser size={18} /> ورود / ثبت‌نام
                </Link>
              )}

              {/* community stats to fill the drawer */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  ["۱۲M+", "بازیکن"],
                  ["۹", "عنوان"],
                  ["۱۵۰+", "کشور"],
                ].map(([v, l]) => (
                  <div key={l} className="card py-3 px-1">
                    <div className="font-en font-extrabold text-sm grad-text">{v}</div>
                    <div className="text-[0.62rem] text-dim mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </nav>
            <div className="mt-auto p-4 border-t border-line">
              <div className="flex items-center justify-between min-h-11">
                <span className="text-sm text-dim font-semibold">حالت نمایش</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-sm font-bold text-acc py-2 px-3 -m-2"
                >
                  {theme === "dark" ? (
                    <>
                      <IconSun size={17} /> روز
                    </>
                  ) : (
                    <>
                      <IconMoon size={17} /> شب
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between mt-4 min-h-11">
                <span className="text-sm text-dim font-semibold">رنگ نئون</span>
                <div className="flex gap-2">
                  {ACCENTS.map((a) => (
                    <button
                      key={a.key}
                      onClick={() => setAccent(a.key)}
                      aria-label={a.label}
                      title={a.label}
                      className={`w-8 h-8 rounded-full transition-transform hover:scale-110 active:scale-95 ${
                        accent === a.key ? "scale-110" : "opacity-70"
                      }`}
                      style={{ background: a.color }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-dim">
                <IconGamepad size={16} className="text-acc" />
                ساختهٔ Vortex Gaming Studio
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
