import Link from "next/link";
import { img } from "@/lib/img";
import { featured, games } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, SectionTitle, StatCounter } from "@/components/ui";
import { toFa } from "@/lib/format";
import {
  IconArrowLeft,
  IconCloud,
  IconCrosshair,
  IconFlame,
  IconGamepad,
  IconGauge,
  IconGhost,
  IconMonitor,
  IconPlay,
  IconRocket,
  IconShield,
  IconSparkles,
  IconStar,
  IconSword,
  IconTrophy,
  IconTruck,
  IconUsers,
  IconZap,
} from "@/components/Icons";

const genreTiles = [
  { label: "مسابقه‌ای", icon: IconGauge, from: "#7c3aed", to: "#22d3ee", count: 1 },
  { label: "اکشن", icon: IconZap, from: "#f59e0b", to: "#ef4444", count: 2 },
  { label: "تیراندازی", icon: IconCrosshair, from: "#22c55e", to: "#0ea5e9", count: 2 },
  { label: "نقش‌آفرینی", icon: IconSword, from: "#ef4444", to: "#8b5cf6", count: 1 },
  { label: "ورزشی", icon: IconTrophy, from: "#22c55e", to: "#eab308", count: 1 },
  { label: "ترسناک", icon: IconGhost, from: "#0ea5e9", to: "#1e293b", count: 1 },
  { label: "مستقل", icon: IconSparkles, from: "#d946ef", to: "#f59e0b", count: 1 },
];

const whyItems = [
  {
    icon: IconMonitor,
    title: "4K و ۱۲۰ فریم",
    desc: "همهٔ بازی‌های ورتکس روی Xbox Series X با کیفیت 4K نهایی و نرخ فریم ۱۲۰ اجرا می‌شوند؛ بدون افت فریم، بدون بهانه.",
  },
  {
    icon: IconCloud,
    title: "بازی ابری ورتکس",
    desc: "بدون کنسول و بدون دانلود؛ فقط مرورگر. بازی‌های ورتکس را از هر دستگاهی با استریم ۱۰۸۰p تجربه کن.",
  },
  {
    icon: IconShield,
    title: "ضمانت اصالت کالا",
    desc: "تمام کنسول‌ها و اکسسوری‌ها اورجینال با ۱۸ ماه گارانتی معتبر ورتکس و پشتیبانی تعویض ۷ روزه.",
  },
  {
    icon: IconTruck,
    title: "ارسال برق‌آسا",
    desc: "تهران ۲۴ ساعته، شهرستان‌ها ۴۸ تا ۷۲ ساعت؛ با بسته‌بندی ضدضربهٔ اختصاصی گیمرها.",
  },
];

const quotes = [
  {
    name: "آرش رستمی",
    tag: "بازیکن SHADOW OF TEHRAN",
    text: "پشت‌بام‌های تهران قدیم توی این بازی آن‌قدر واقعی‌اند که دلم گرفت. بهترین بازی ایرانی که تا حالا تجربه کردم؛ در حد بهترین‌های دنیا.",
    initial: "آ",
  },
  {
    name: "نگار کاظمی",
    tag: "استریمر Xbox",
    text: "NEON HORIZON را ۲۰۰ ساعت استریم کردم و هنوز خسته نشده‌ام. گرافیک و فیزیک ماشین‌ها واقعاً نسل بعدی است. فروشگاه ورتکس هم فوق‌العاده سریع بود.",
    initial: "ن",
  },
  {
    name: "سامان مرادی",
    tag: "گردآورندهٔ پلاتینوم",
    text: "DRAGON REALMS را کامل کردم؛ ۲۴۰ ساعت! داستانش از خیلی بازی‌های غربی بهتر بود. مشتری‌موشن ابدی ورتکس هستم.",
    initial: "س",
  },
];

const marqueeItems = [
  "SHADOW OF TEHRAN",
  "NEON HORIZON",
  "DRAGON REALMS",
  "STARFALL",
  "MECHA STORM",
  "THUNDER PROTOCOL",
  "SILENT DEPTH",
  "LEGENDS LEAGUE 26",
  "PIXEL QUEST",
];

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img("hero-arena")}
          alt="استادیوم esports ورتکس"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, var(--hero-scrim-top), var(--hero-scrim-mid), var(--hero-scrim-bottom))",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,transparent,var(--hero-scrim-bottom))]" />

        {/* floating orbs */}
        <div className="anim-orb absolute w-72 h-72 rounded-full bg-acc/15 blur-[100px] top-[12%] start-[6%] pointer-events-none" />
        <div
          className="anim-orb absolute w-80 h-80 rounded-full bg-acc/10 blur-[110px] bottom-[10%] end-[4%] pointer-events-none"
          style={{ animationDelay: "-4s" }}
        />

        {/* floating product card (desktop) */}
        <div className="hidden xl:block absolute bottom-[18%] end-[5%] z-10">
          <div className="anim-float glass rounded-3xl p-4 w-64 shadow-2xl">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img("controller")}
                alt="دسته بی‌سیم Xbox"
                className="w-20 h-20 rounded-2xl object-cover"
              />
              <div className="min-w-0">
                <div className="chip chip-acc text-[0.62rem]! mb-1">
                  <IconFlame size={12} /> داغ‌ترین اکسسوری
                </div>
                <div className="font-extrabold text-sm">
                  دستهٔ بی‌سیم Xbox
                </div>
                <div className="text-acc font-extrabold text-sm mt-1">
                  {toFa(4290000)} تومان
                </div>
              </div>
            </div>
            <Link
              href="/store/xbox-controller"
              className="btn-ghost w-full mt-3 py-2! text-xs!"
            >
              مشاهدهٔ محصول <IconArrowLeft size={14} />
            </Link>
          </div>
        </div>

        {/* content */}
        <div className="wrap relative z-10 pt-28 pb-28 px-5 md:pb-24">
          <Reveal>
            <div className="chip chip-acc text-xs! py-1.5! px-4! mb-5 md:mb-6">
              <IconRocket size={14} />
              استودیوی بازی‌سازی ایرانی + فروشگاه رسمی
            </div>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="text-[2.35rem] leading-[1.18] sm:text-6xl md:text-7xl font-extrabold max-w-3xl">
              دنیای بعدی‌ات،
              <br />
              <span className="grad-text">همین‌جا شروع می‌شود</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 md:mt-6 text-dim text-[0.95rem] md:text-lg leading-7 md:leading-9 max-w-xl">
              ورتکس گیمینگ ۹ عنوان بزرگ برای Xbox Series X|S و PC ساخته است —
              از ماجرای «سایهٔ تهران» تا درفت شبانهٔ «افقِ نئون». همین حالا وارد
              فروشگاه شو، بازی یا کنسولت را انتخاب کن و وارد ورتکس شو.
            </p>
          </Reveal>
          <Reveal delay={270}>
            <div className="mt-7 md:mt-9 grid sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/store"
                className="btn-acc px-8! py-3.5! text-base w-full sm:w-auto"
              >
                ورود به فروشگاه <IconArrowLeft size={19} />
              </Link>
              <a
                href="#featured"
                className="btn-ghost px-8! py-3.5! text-base w-full sm:w-auto"
              >
                <IconPlay size={17} /> تماشای عنوان‌ها
              </a>
            </div>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.8rem] md:text-sm text-dim">
              <span className="flex items-center gap-2">
                <IconShield size={16} className="text-acc" /> ضمانت اصالت کالا
              </span>
              <span className="flex items-center gap-2">
                <IconTruck size={16} className="text-acc" /> ارسال ۲۴ ساعتهٔ تهران
              </span>
              <span className="flex items-center gap-2">
                <IconUsers size={16} className="text-acc" /> بیش از ۱۲ میلیون بازیکن
              </span>
            </div>
          </Reveal>
        </div>

        {/* scroll cue */}
        <a
          href="#featured"
          aria-label="ادامه"
          className="absolute bottom-8 md:bottom-6 left-1/2 -translate-x-1/2 z-10 text-dim hover:text-acc transition-colors"
        >
          <div className="anim-float flex flex-col items-center gap-1">
            <span className="text-[0.65rem] tracking-widest">اسکرول کن</span>
            <svg width="18" height="26" viewBox="0 0 18 26" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="1" y="1" width="16" height="24" rx="8" />
              <path d="M9 6v5" strokeLinecap="round" />
            </svg>
          </div>
        </a>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="relative border-y border-line bg-bg2/80 backdrop-blur py-4 overflow-hidden">
        <div className="anim-marquee flex w-max items-center gap-10" dir="ltr">
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i} className="flex items-center gap-10 shrink-0">
              <span className="font-en font-bold text-sm tracking-[0.18em] text-dim">
                {t}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-acc/70 shrink-0" />
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="absolute inset-y-0 end-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      </div>

      {/* ================= FEATURED ================= */}
      <section id="featured" className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              kicker="عناوین برگزیده"
              title={
                <>
                  بازی‌هایی که <span className="grad-text">نشان دادند</span>
                </>
              }
              desc="چهار عنوانی که رکوردهای فروش و امتیاز منتقدان را جابه‌جا کردند — ساختهٔ تیم ورتکس، برای گیمرهای دنیا."
            />
            <Reveal delay={120}>
              <Link href="/store" className="btn-ghost">
                همهٔ {toFa(games.length)} بازی <IconArrowLeft size={17} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-8 md:mt-10 grid gap-5 sm:gap-6 grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <ProductCard p={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GENRES ================= */}
      <section className="section pt-0!">
        <div className="wrap">
          <SectionTitle
            kicker="ژانرها"
            title="هر حال و هوایی، یک دنیا"
            desc="از درفت نئونی تا ترسِ اعماق؛ ژانر موردعلاقه‌ات را انتخاب کن."
            center
          />
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {genreTiles.map((g, i) => (
              <Reveal key={g.label} delay={i * 60}>
                <Link
                  href={`/store?genre=${encodeURIComponent(g.label)}`}
                  className="card card-hover group relative overflow-hidden p-5 flex flex-col items-center gap-3 text-center h-full"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(120% 120% at 50% 0%, ${g.from}26, transparent 70%)`,
                    }}
                  />
                  <span
                    className="relative w-12 h-12 rounded-2xl grid place-items-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                  >
                    <g.icon size={22} />
                  </span>
                  <span className="relative font-bold text-sm">{g.label}</span>
                  <span className="relative text-[0.7rem] text-dim">
                    {toFa(g.count)} عنوان
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONSOLE SHOWCASE ================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_50%,color-mix(in_srgb,var(--acc)_7%,transparent),transparent)]" />
        <div className="wrap section grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-acc/10 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img("console-x")}
                alt="کنسول Xbox Series X"
                className="relative rounded-[1.6rem] border border-line shadow-2xl w-full object-cover aspect-square"
              />
              <div className="absolute -bottom-4 start-6 glass rounded-2xl px-5 py-3 flex items-center gap-3 anim-glow">
                <IconGamepad className="text-acc" />
                <div>
                  <div className="text-xs text-dim">موجود در انبار</div>
                  <div className="font-extrabold text-sm">Xbox Series X</div>
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionTitle
              kicker="قدرت خام"
              title={
                <>
                  کنسولی که <span className="grad-text">همه‌چیز را می‌کُشد</span>
                </>
              }
              desc="Xbox Series X با ۱۲ ترافلاپس قدرت گرافیکی و SSD یک ترابایتی، هر بازی ورتکس را در 4K و ۱۲۰ فریم بر ثانیه اجرا می‌کند. بارگذاری؟ تقریباً وجود ندارد."
            />
            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                ["۱۲", "ترافلاپس قدرت"],
                ["۱TB", "حافظهٔ SSD"],
                ["۱۲۰", "فریم بر ثانیه"],
              ].map(([v, l], i) => (
                <Reveal key={l} delay={i * 80}>
                  <div className="card p-4 text-center">
                    <div className="font-en font-extrabold text-2xl grad-text">
                      {v}
                    </div>
                    <div className="text-[0.7rem] text-dim mt-1">{l}</div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/store/xbox-series-x" className="btn-acc">
                  خرید کنسول <IconArrowLeft size={17} />
                </Link>
                <Link href="/store?tab=console" className="btn-ghost">
                  همهٔ سخت‌افزارها
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="section py-16! border-y border-line bg-bg2/60">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4 gap-10">
          <Reveal>
            <StatCounter to={12} suffix="M+" label="بازیکن فعال در جهان" />
          </Reveal>
          <Reveal delay={80}>
            <StatCounter to={9} label="عنوان منتشرشده" />
          </Reveal>
          <Reveal delay={160}>
            <StatCounter to={32} label="جایزهٔ بین‌المللی" />
          </Reveal>
          <Reveal delay={240}>
            <StatCounter to={150} suffix="+" label="کشور در حال بازی" />
          </Reveal>
        </div>
      </section>

      {/* ================= WHY ================= */}
      <section className="section">
        <div className="wrap">
          <SectionTitle
            kicker="چرا ورتکس؟"
            title="تجربه‌ای که لیاقتش را داری"
            desc="از کیفیت فنی بازی‌ها تا ارسال و پشتیبانی؛ همه‌چیز در ورتکس برای یک هدف طراحی شده: تجربهٔ بی‌نقص گیمینگ."
            center
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((w, i) => (
              <Reveal key={w.title} delay={i * 90}>
                <div className="card card-hover p-6 h-full">
                  <span className="w-12 h-12 rounded-2xl bg-acc/12 border border-acc/25 grid place-items-center text-acc">
                    <w.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-extrabold">{w.title}</h3>
                  <p className="mt-3 text-sm text-dim leading-7">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= QUOTES ================= */}
      <section className="section pt-0!">
        <div className="wrap">
          <SectionTitle kicker="جامعهٔ ورتکس" title="گیمرها چه می‌گویند" center />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {quotes.map((q, i) => (
              <Reveal key={q.name} delay={i * 100}>
                <figure className="card card-hover p-6 h-full flex flex-col">
                  <div className="flex items-center gap-1 text-acc">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <IconStar key={s} size={14} />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-8 text-ink/90 flex-1">
                    «{q.text}»
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-line flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-acc/15 border border-acc/30 text-acc font-extrabold grid place-items-center">
                      {q.initial}
                    </span>
                    <span>
                      <span className="block font-bold text-sm">{q.name}</span>
                      <span className="block text-[0.7rem] text-dim mt-0.5">
                        {q.tag}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section pt-0!">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-line p-10 md:p-16 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-acc/15 via-transparent to-acc/10" />
              <div className="anim-orb absolute w-72 h-72 rounded-full bg-acc/20 blur-[110px] -top-20 -start-10" />
              <div className="anim-orb absolute w-72 h-72 rounded-full bg-acc/15 blur-[110px] -bottom-24 -end-10" style={{ animationDelay: "-5s" }} />
              <div className="relative">
                <div className="chip chip-acc mx-auto text-xs!">
                  <IconFlame size={13} /> پیش‌خرید MECHA STORM باز شد
                </div>
                <h2 className="mt-5 text-3xl md:text-5xl font-extrabold leading-tight">
                  آماده‌ای <span className="grad-text">وارد ورتکس</span> بشوی؟
                </h2>
                <p className="mt-4 text-dim max-w-lg mx-auto leading-8">
                  همین حالا حساب بساز، اولین خریدت را با کد تخفیف VORTEX10 انجام
                  بده و ۱۰٪ ارزان‌تر بازی کن.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link href="/store" className="btn-acc px-8! py-3.5!">
                    شروع خرید <IconArrowLeft size={18} />
                  </Link>
                  <Link href="/login" className="btn-ghost px-8! py-3.5!">
                    ساخت حساب کاربری
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
