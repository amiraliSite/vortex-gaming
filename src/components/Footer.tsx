"use client";

import Link from "next/link";
import { useState } from "react";
import {
  IconInstagram,
  IconLinkedin,
  IconSend,
  IconTelegram,
  IconYoutube,
  IconMail,
  IconCheck,
} from "./Icons";
import { Logo } from "./ui";

const storeLinks = [
  { href: "/store", label: "همهٔ محصولات" },
  { href: "/store?tab=game", label: "بازی‌ها" },
  { href: "/store?tab=console", label: "کنسول‌ها" },
  { href: "/store?tab=gear", label: "اکسسوری" },
];

const companyLinks = [
  { href: "/about", label: "دربارهٔ ورتکس" },
  { href: "/about#timeline", label: "مسیر ما" },
  { href: "/about#values", label: "ارزش‌ها" },
  { href: "/login", label: "حساب کاربری" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="border-t border-line bg-bg2">
      <div className="wrap py-14 px-5">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={40} />
              <span className="leading-none">
                <span className="font-en font-extrabold text-xl tracking-wider block">
                  VORTEX
                </span>
                <span className="text-[0.65rem] text-dim tracking-[0.3em]">
                  GAMING
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm text-dim leading-7">
              استودیوی بازی‌سازی ایرانی؛ سازندهٔ SHADOW OF TEHRAN و ۸ عنوان دیگر
              برای Xbox Series X|S، PC و بازی ابری. ما بازی می‌سازیم تا جهان
              صدایش را بشنود.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {[
                { icon: IconInstagram, label: "اینستاگرام" },
                { icon: IconTelegram, label: "تلگرام" },
                { icon: IconYoutube, label: "یوتیوب" },
                { icon: IconLinkedin, label: "لینکدین" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  onClick={(e) => e.preventDefault()}
                  className="w-10 h-10 rounded-xl grid place-items-center border border-line text-dim hover:text-acc hover:border-acc/50 transition-colors"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* store */}
          <div>
            <h4 className="font-extrabold mb-4">فروشگاه</h4>
            <ul className="space-y-2.5">
              {storeLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-dim hover:text-acc transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* company */}
          <div>
            <h4 className="font-extrabold mb-4">شرکت</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-dim hover:text-acc transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* newsletter */}
          <div>
            <h4 className="font-extrabold mb-4">خبرنامهٔ ورتکس</h4>
            <p className="text-sm text-dim leading-7 mb-4">
              اول از همه از تخفیف‌ها، تریلرها و تاریخ انتشار MECHA STORM باخبر شو.
            </p>
            {sent ? (
              <div className="flex items-center gap-2 text-acc font-bold text-sm bg-acc/10 border border-acc/30 rounded-xl px-4 py-3">
                <IconCheck size={18} /> عضویت تو ثبت شد!
              </div>
            ) : (
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setSent(true);
                }}
              >
                <div className="relative flex-1">
                  <IconMail
                    size={17}
                    className="absolute top-1/2 -translate-y-1/2 start-3 text-dim pointer-events-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ایمیل تو"
                    className="field ps-10! py-2.5! text-sm"
                  />
                </div>
                <button
                  type="submit"
                  aria-label="عضویت"
                  className="btn-acc px-3.5! py-2.5!"
                >
                  <IconSend size={17} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="divider-glow my-9" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-dim">
          <div>
            © ۱۴۰۵ VORTEX GAMING — تمام حقوق محفوظ است.
          </div>
          <div className="flex items-center gap-1.5">
            <span>طراحی و توسعه:</span>
            <span className="font-extrabold grad-text">امیرعلی محمدی</span>
            <span className="font-en text-xs">(Amir Ali Mohammadi)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
