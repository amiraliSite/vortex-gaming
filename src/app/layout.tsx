import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/lib/contexts";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  metadataBase: new URL("https://amiralisite.github.io/vortex-gaming"),
  title: {
    default: "VORTEX GAMING | استودیو و فروشگاه بازی‌های ایرانی",
    template: "%s | VORTEX GAMING",
  },
  description:
    "ورتکس گیمینگ؛ استودیوی بازی‌سازی ایرانی و فروشگاه رسمی بازی‌های کامپیوتری، Xbox Series X|S، کنسول و اکسسوری گیمینگ. سازندهٔ SHADOW OF TEHRAN، NEON HORIZON و DRAGON REALMS — طراحی و توسعه توسط امیرعلی محمدی",
  authors: [{ name: "Amir Ali Mohammadi" }],
  keywords: [
    "بازی کامپیوتر",
    "Xbox",
    "گیمینگ",
    "فروشگاه بازی",
    "ورتکس",
    "Vortex Gaming",
    "بازی ایرانی",
  ],
  openGraph: {
    title: "VORTEX GAMING | وارد ورتکس شو",
    description:
      "استودیوی بازی‌سازی ایرانی و فروشگاه رسمی بازی، کنسول Xbox و اکسسوری گیمینگ",
    type: "website",
    locale: "fa_IR",
    siteName: "VORTEX GAMING",
    images: [
      {
        url: "/img/hero-arena.webp",
        width: 1344,
        height: 768,
        alt: "VORTEX GAMING — استودیو و فروشگاه بازی",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#06070d",
  width: "device-width",
  initialScale: 1,
};

const themeInit = `(function(){try{var t=localStorage.getItem('vortex-theme')||'dark';var a=localStorage.getItem('vortex-accent')||'green';var d=document.documentElement;d.dataset.theme=t;d.dataset.accent=a;}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.dataset.accent='green';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-theme="dark" data-accent="green" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
