import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginClient } from "@/components/LoginClient";

export const metadata: Metadata = {
  title: "ورود به حساب",
  description:
    "ورود یا ساخت حساب کاربری در ورتکس گیمینگ برای خرید بازی، کنسول Xbox و اکسسوری گیمینگ",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen grid place-items-center text-dim pt-20">
          در حال بارگذاری...
        </div>
      }
    >
      <LoginClient />
    </Suspense>
  );
}
