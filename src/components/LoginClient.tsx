"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/contexts";
import { img } from "@/lib/img";
import { Logo } from "./ui";
import {
  IconArrowLeft,
  IconCheckCircle,
  IconEye,
  IconEyeOff,
  IconLock,
  IconUser,
  IconZap,
  IconHeart,
  IconTruck,
  IconGamepad,
} from "./Icons";

type Mode = "login" | "register";

export function LoginClient() {
  const params = useSearchParams();
  const router = useRouter();
  const { user, login, logout, mounted } = useAuth();

  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const next = params.get("next") || "/store";

  // already logged in
  const [justLoggedIn, setJustLoggedIn] = useState(false);
  useEffect(() => {
    if (mounted && user) setJustLoggedIn(true);
  }, [mounted, user]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "register" && name.trim().length < 2) {
      setError("اسمت را کامل بنویس (حداقل ۲ حرف).");
      return;
    }
    if (username.trim().length < 3) {
      setError("نام کاربری باید حداقل ۳ کاراکتر باشد.");
      return;
    }
    if (password.length < 6) {
      setError("رمز عبور باید حداقل ۶ کاراکتر باشد.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(mode === "register" ? name.trim() : username.trim());
      setLoading(false);
      setJustLoggedIn(true);
    }, 950);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center">
      {/* ==== art side (visible md+) ==== */}
      <div className="hidden md:block absolute inset-y-0 end-0 w-[46%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img("login-gamer")}
          alt="گیمر حرفه‌ای"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-bg/40 to-bg" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/60" />
        {/* floating chips */}
        <div className="absolute top-24 end-10 glass rounded-2xl px-5 py-3 anim-float">
          <div className="text-xs text-dim">جامعهٔ ورتکس</div>
          <div className="font-extrabold grad-text text-lg">۱۲ میلیون بازیکن</div>
        </div>
        <div
          className="absolute bottom-40 end-24 glass rounded-2xl px-5 py-3 anim-float"
          style={{ animationDelay: "-2.5s" }}
        >
          <div className="text-xs text-dim">کتابخانهٔ ورتکس</div>
          <div className="font-extrabold text-lg">۹ عنوان انحصاری</div>
        </div>
        {/* quote */}
        <div className="absolute bottom-16 inset-x-10">
          <p className="text-xl font-extrabold leading-9">
            «هر ورود به ورتکس، یک{" "}
            <span className="grad-text">Level Up</span> تازه است.»
          </p>
          <p className="mt-2 text-sm text-dim">— تیم توسعهٔ Vortex Gaming</p>
        </div>
      </div>

      {/* ==== form side ==== */}
      <div className="relative z-10 w-full md:w-[54%] px-4 sm:px-5 pt-24 pb-16 md:py-20">
        <div className="max-w-md mx-auto md:mx-14 lg:mx-20">
          {!justLoggedIn ? (
            <>
              <div className="flex items-center gap-3">
                <Logo size={44} />
                <div>
                  <div className="font-en font-extrabold text-xl tracking-wider">
                    VORTEX
                  </div>
                  <div className="text-[0.6rem] text-dim tracking-[0.3em]">
                    GAMING
                  </div>
                </div>
              </div>

              <h1 className="mt-7 text-3xl font-extrabold leading-snug">
                {mode === "login" ? (
                  <>
                    خوش برگشتی، <span className="grad-text">گیمر</span>
                  </>
                ) : (
                  <>
                    حسابت را <span className="grad-text">بساز</span>
                  </>
                )}
              </h1>
              <p className="mt-2.5 text-dim text-sm leading-7">
                {mode === "login"
                  ? "برای خرید بازی، کنسول و اکسسوری وارد حساب کاربری‌ات شو."
                  : "در کمتر از یک دقیقه عضو بزرگ‌ترین جامعهٔ گیمینگ ایران شو."}
              </p>

              {/* benefits */}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip">
                  <IconZap size={13} className="text-acc" /> خرید سریع‌تر
                </span>
                <span className="chip">
                  <IconHeart size={13} className="text-acc" /> لیست علاقه‌مندی
                </span>
                <span className="chip">
                  <IconTruck size={13} className="text-acc" /> پیگیری سفارش
                </span>
              </div>

              {/* tabs */}
              <div className="mt-7 grid grid-cols-2 bg-card2 border border-line rounded-2xl p-1.5">
                {(
                  [
                    ["login", "ورود"],
                    ["register", "ثبت‌نام"],
                  ] as [Mode, string][]
                ).map(([k, label]) => (
                  <button
                    key={k}
                    onClick={() => {
                      setMode(k);
                      setError("");
                    }}
                    className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
                      mode === k
                        ? "bg-acc text-accink shadow-lg"
                        : "text-dim hover:text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* form */}
              <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
                {mode === "register" && (
                  <div className="anim-pop">
                    <label className="text-xs font-bold text-dim mb-1.5 block">
                      نام و نام خانوادگی
                    </label>
                    <div className="relative">
                      <IconUser
                        size={17}
                        className="absolute top-1/2 -translate-y-1/2 start-4 text-dim pointer-events-none"
                      />
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="مثلاً: امیرعلی محمدی"
                        className="field ps-11!"
                        autoComplete="name"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold text-dim mb-1.5 block">
                    نام کاربری
                  </label>
                  <div className="relative">
                    <IconGamepad
                      size={17}
                      className="absolute top-1/2 -translate-y-1/2 start-4 text-dim pointer-events-none"
                    />
                    <input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="مثلاً: amirali_gamer"
                      className="field ps-11!"
                      autoComplete="username"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-dim mb-1.5 block">
                    رمز عبور
                  </label>
                  <div className="relative">
                    <IconLock
                      size={17}
                      className="absolute top-1/2 -translate-y-1/2 start-4 text-dim pointer-events-none"
                    />
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="field ps-11! pe-11!"
                      autoComplete={
                        mode === "login" ? "current-password" : "new-password"
                      }
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label="نمایش رمز"
                      className="absolute top-1/2 -translate-y-1/2 end-3.5 text-dim hover:text-acc transition-colors"
                    >
                      {showPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                {mode === "login" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer text-dim select-none">
                      <span
                        className={`w-5 h-5 rounded-md border grid place-items-center transition-all ${
                          remember
                            ? "bg-acc border-acc text-accink"
                            : "border-line"
                        }`}
                        onClick={() => setRemember((v) => !v)}
                      >
                        {remember && <IconCheckCircle size={13} />}
                      </span>
                      مرا به خاطر بسپار
                    </label>
                    <span className="text-dim cursor-default">فراموشی رمز؟</span>
                  </div>
                )}

                {error && (
                  <div className="anim-pop text-sm text-red-400 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                    {error}
                  </div>
                )}

                <button type="submit" disabled={loading} className="btn-acc w-full py-3.5!">
                  {loading ? (
                    <>
                      <span className="w-5 h-5 rounded-full border-2 border-accink/40 border-t-accink animate-spin" />
                      در حال ورود به ورتکس...
                    </>
                  ) : mode === "login" ? (
                    <>
                      ورود به حساب <IconArrowLeft size={18} />
                    </>
                  ) : (
                    <>
                      ساخت حساب و ورود <IconArrowLeft size={18} />
                    </>
                  )}
                </button>

                <p className="text-center text-[0.7rem] text-dim leading-6">
                  این یک حساب نمایشی است؛ هر نام کاربری و رمز دلخواه (حداقل ۶
                  کاراکتر) وارد کن.
                </p>
              </form>

              <p className="mt-6 text-center text-sm text-dim">
                <Link href="/store" className="text-acc font-bold hover:underline">
                  فعلاً فقط تماشا می‌کنم
                </Link>
              </p>
            </>
          ) : (
            /* ==== success state ==== */
            <div className="anim-pop text-center py-10">
              <div className="relative inline-block">
                <div className="absolute inset-0 rounded-full bg-acc/25 blur-2xl scale-150 anim-glow" />
                <span className="relative w-24 h-24 rounded-full bg-acc text-accink grid place-items-center mx-auto shadow-2xl">
                  <IconCheckCircle size={46} />
                </span>
              </div>
              <h2 className="mt-8 text-2xl font-extrabold">
                خوش آمدی، <span className="grad-text">{user?.name}</span>!
              </h2>
              <p className="mt-3 text-dim leading-7">
                ورودت با موفقیت انجام شد. حالا می‌توانی خریدت را کامل کنی.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <button onClick={() => router.push(next)} className="btn-acc">
                  {next === "/store" ? "رفتن به فروشگاه" : "ادامهٔ خرید"}{" "}
                  <IconArrowLeft size={18} />
                </button>
                <button
                  onClick={() => {
                    logout();
                    setJustLoggedIn(false);
                    setUsername("");
                    setPassword("");
                  }}
                  className="btn-ghost"
                >
                  خروج از حساب
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
