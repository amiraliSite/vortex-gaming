import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "تسویه حساب",
  description: "تسویه حساب و پرداخت امن سفارش در فروشگاه ورتکس گیمینگ",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
