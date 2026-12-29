import { Suspense } from "react";
import type { Metadata } from "next";
import { StoreClient } from "@/components/StoreClient";

export const metadata: Metadata = {
  title: "فروشگاه",
  description:
    "فروشگاه رسمی ورتکس گیمینگ؛ خرید بازی‌های کامپیوتری، کنسول Xbox Series X|S، دسته، هدست و سخت‌افزار گیمینگ با ضمانت اصالت کالا",
};

export default function StorePage() {
  return (
    <Suspense
      fallback={
        <div className="wrap pt-32 pb-20 px-5 text-dim">در حال بارگذاری فروشگاه...</div>
      }
    >
      <StoreClient />
    </Suspense>
  );
}
