import Link from "next/link";
import type { Metadata } from "next";
import { img } from "@/lib/img";
import { Reveal, SectionTitle, StatCounter } from "@/components/ui";
import {
  IconArrowLeft,
  IconFlame,
  IconGamepad,
  IconHeart,
  IconRocket,
  IconShield,
  IconSparkles,
  IconTrophy,
  IconUsers,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "دربارهٔ ورتکس",
  description:
    "داستان Vortex Gaming؛ استودیوی بازی‌سازی ایرانی که از تهران شروع شد و به ۱۲ میلیون بازیکن در ۱۵۰ کشور رسید",
};

const timeline = [
  {
    year: "۱۳۹۸",
    title: "تولد ورتکس",
    desc: "ورتکس گیمینگ توسط امیرعلی محمدی با تیمی ۶ نفره در یک اتاق کوچک در تهران بنیان گذاشته شد؛ با یک باور ساده: بازی خوب، جغرافیا نمی‌شناسد.",
  },
  {
    year: "۱۴۰۰",
    title: "اولین انتشار: PIXEL QUEST",
    desc: "اولین بازی ما با هنر پیکسلی دست‌ساز منتشر شد و در هفتهٔ اول ۲۰۰ هزار نسخه فروخت؛ اثبات کرد که راه درستی انتخاب کرده‌ایم.",
  },
  {
    year: "۱۴۰۱",
    title: "SILENT DEPTH و اولین جایزهٔ جهانی",
    desc: "بازی ترسناک زیرآبی ما برندهٔ جایزهٔ «بهترین بازی مستقل» در نمایشگاه بازی‌های توکیو شد؛ اولین جایزهٔ بین‌المللی برای یک بازی ایرانی.",
  },
  {
    year: "۱۴۰۳",
    title: "ورود به Xbox",
    desc: "امضای قرارداد همکاری با مایکروسافت و انتشار بازی‌های ورتکس روی Xbox Series X|S و سرویس بازی ابری؛ روزی که نام ایران را روی صفحهٔ نمایش‌های دنیا دیدیم.",
  },
  {
    year: "۱۴۰۵",
    title: "۱۲ میلیون بازیکن",
    desc: "انتشار SHADOW OF TEHRAN و NEON HORIZON؛ رکورد پرفروش‌ترین بازی‌های ایرانی و رسیدن به جامعهٔ ۱۲ میلیونی بازیکن در ۱۵۰ کشور.",
  },
];

const values = [
  {
    icon: IconTrophy,
    title: "کیفیت، بدون معامله",
    desc: "هیچ بازی‌ای پیش از آن‌که به سطح استاندارد جهانی برسد منتشر نمی‌شود؛ حتی اگر ماه‌ها منتظر بمانید.",
  },
  {
    icon: IconSparkles,
    title: "نوآوری جسورانه",
    desc: "از تهرانِ قرن نوزدهم تا مکاهای نبرد؛ ما داستان‌هایی می‌سازیم که کسی جرأت ساختنشان را نداشته است.",
  },
  {
    icon: IconUsers,
    title: "جامعه اول",
    desc: "بازخورد بازیکن‌ها جدی‌ترین نقشهٔ راه ماست؛ بیش از ۴۰۰ به‌روزرسانی رایگان بر اساس نظرات شما.",
  },
  {
    icon: IconHeart,
    title: "افتخار ایرانی",
    desc: "هر بازی ورتکس یک سفیر فرهنگی است؛ ما به ریشه‌هایمان افتخار می‌کنیم و آن را با جهان به اشتراک می‌گذاریم.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img("studio")}
          alt="استودیوی ورتکس"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, var(--hero-scrim-top), var(--hero-scrim-mid), var(--hero-scrim-bottom))",
          }}
        />
        <div className="wrap relative z-10 pt-32 pb-16 px-4 sm:px-5 md:pt-36 md:pb-20 text-center">
          <Reveal>
            <div className="chip chip-acc mx-auto text-xs!">
              <IconGamepad size={13} /> از تهران، برای دنیا
            </div>
            <h1 className="mt-5 md:mt-6 text-[2.1rem] sm:text-4xl md:text-6xl font-extrabold leading-[1.25]">
              ما <span className="grad-text">بازی</span> می‌سازیم،
              <br />
              نه فقط کد
            </h1>
            <p className="mt-5 md:mt-6 text-dim max-w-2xl mx-auto text-sm md:text-lg leading-8 md:leading-9">
              ورتکس گیمینگ خانهٔ تیمی از بازی‌سازان، هنرمندها و رؤیاباف‌های
              ایرانی است که ۹ عنوان بزرگ برای کنسول و PC ساخته‌اند — و این فقط
              شروع ماجراست.
            </p>
          </Reveal>
        </div>
      </section>

      {/* story */}
      <section className="section">
        <div className="wrap grid lg:grid-cols-2 gap-10 lg:gap-12 items-center px-4 sm:px-5">
          <div>
            <SectionTitle
              kicker="داستان ما"
              title={
                <>
                  از یک اتاق کوچک،
                  <br />
                  تا <span className="grad-text">استودیوی جهان‌طرف</span>
                </>
              }
            />
            <Reveal delay={100}>
              <div className="mt-6 space-y-5 text-dim leading-9">
                <p>
                  سال ۱۳۹۸، شش نفر دور یک میز نشستند و تصمیمی گرفتند که خیلی‌ها
                  دیوانه‌وار می‌دانستند: ساختن بازی‌های کنسولیِ بزرگ در ایران.
                  آن‌ها نه سرمایهٔ کلان داشتند و نه حمایت نهادها؛ فقط ایده‌هایی
                  داشتند که می‌ارزید شنیده شوند.
                </p>
                <p>
                  امروز ورتکس با تیمی ۸۵ نفره در تهران، بازی‌هایی می‌سازد که
                  میلیون‌ها بازیکن در ۱۵۰ کشور تجربه می‌کنند. بازی‌هایی که
                  داستانشان از کوچه‌های تهران قدیم تا کهکشان‌های دوردست را
                  دربر می‌گیرد؛ بازی‌هایی که فارسی را به زبان اصلی بازی‌های
                  نسل جدید آورده‌اند.
                </p>
                <p>
                  مأموریت ما ساده اما بزرگ است: ثابت کنیم بهترین بازی‌های دنیا
                  می‌توانند «ساختِ ایران» باشند. هنوز راه درازی پیش رو است، اما
                  هر قدم، یک Level Up تازه است.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 flex items-center gap-4 card p-5">
                <span className="w-14 h-14 rounded-2xl bg-acc/15 border border-acc/30 text-acc font-extrabold text-xl grid place-items-center shrink-0">
                  ام
                </span>
                <div>
                  <div className="font-extrabold">امیرعلی محمدی</div>
                  <div className="text-sm text-dim mt-0.5">
                    بنیان‌گذار و مدیرعامل Vortex Gaming
                  </div>
                </div>
                <IconRocket className="text-acc ms-auto shrink-0" />
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-acc/10 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img("studio")}
                alt="دفتر استودیو ورتکس"
                className="relative rounded-[1.8rem] border border-line shadow-2xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-5 -start-4 glass rounded-2xl px-5 py-4 anim-float">
                <div className="flex items-center gap-3">
                  <IconFlame className="text-acc" />
                  <div>
                    <div className="font-extrabold text-sm">۸۵ نفر</div>
                    <div className="text-[0.7rem] text-dim">تیم توسعهٔ ورتکس</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* timeline */}
      <section id="timeline" className="section pt-4! border-y border-line bg-bg2/50">
        <div className="wrap px-4 sm:px-5">
          <SectionTitle
            kicker="مسیر ما"
            title="۷ سال، هزاران Level Up"
            center
          />
          <div className="mt-14 relative">
            <div className="absolute inset-y-0 start-[19px] md:start-1/2 md:-translate-x-px w-px bg-gradient-to-b from-acc/60 via-line to-transparent" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={i * 90}>
                  <div
                    className={`relative flex gap-6 md:gap-0 ${
                      i % 2 === 0
                        ? "md:flex-row"
                        : "md:flex-row-reverse"
                    }`}
                  >
                    {/* dot */}
                    <span className="absolute start-[11px] md:start-1/2 md:-translate-x-1/2 top-1.5 w-[17px] h-[17px] rounded-full bg-bg border-[3px] border-acc shadow-[0_0_16px_var(--acc)] z-10" />
                    <div className="ps-12 md:ps-0 md:w-1/2 md:px-10">
                      <div
                        className={`card card-hover p-6 ${
                          i % 2 === 0 ? "md:text-start" : "md:text-end"
                        }`}
                      >
                        <span className="font-en font-extrabold text-acc text-lg">
                          {t.year}
                        </span>
                        <h3 className="mt-2 font-extrabold">{t.title}</h3>
                        <p className="mt-2.5 text-sm text-dim leading-7">
                          {t.desc}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section id="values" className="section">
        <div className="wrap px-4 sm:px-5">
          <SectionTitle
            kicker="ارزش‌ها"
            title="چهار چیزی که هرگز عوض نمی‌شود"
            center
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="card card-hover p-6 h-full text-center">
                  <span className="inline-grid w-14 h-14 rounded-2xl bg-acc/12 border border-acc/25 place-items-center text-acc">
                    <v.icon size={24} />
                  </span>
                  <h3 className="mt-5 font-extrabold">{v.title}</h3>
                  <p className="mt-3 text-sm text-dim leading-7">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="section py-16! border-y border-line bg-bg2/60">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4 gap-10">
          <Reveal>
            <StatCounter to={85} label="نفر تیم توسعه" />
          </Reveal>
          <Reveal delay={80}>
            <StatCounter to={32} label="جایزهٔ بین‌المللی" />
          </Reveal>
          <Reveal delay={160}>
            <StatCounter to={400} suffix="+" label="به‌روزرسانی رایگان" />
          </Reveal>
          <Reveal delay={240}>
            <StatCounter to={7} suffix="y" label="سال تجربهٔ ساخت بازی" />
          </Reveal>
        </div>
      </section>

      {/* cta */}
      <section className="section">
        <div className="wrap px-4 sm:px-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-line p-7 md:p-14 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-acc/15 via-transparent to-acc/10" />
              <div className="relative">
                <IconShield size={40} className="text-acc mx-auto" />
                <h2 className="mt-5 text-3xl md:text-4xl font-extrabold">
                  قدم بعدی را <span className="grad-text">با هم</span> برمی‌داریم
                </h2>
                <p className="mt-4 text-dim max-w-lg mx-auto leading-8">
                  بازی بعدی ورتکس، MECHA STORM، در اسفند ۱۴۰۵ منتشر می‌شود.
                  پیش‌خریدش را از دست نده.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link href="/store/mecha-storm" className="btn-acc">
                    پیش‌خرید MECHA STORM <IconArrowLeft size={18} />
                  </Link>
                  <Link href="/store" className="btn-ghost">
                    مشاهدهٔ بازی‌ها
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
