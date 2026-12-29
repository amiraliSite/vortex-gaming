import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[85vh] grid place-items-center px-5 pt-24 relative overflow-hidden">
      <div className="anim-orb absolute w-96 h-96 rounded-full bg-acc/10 blur-[120px] top-0 start-1/4" />
      <div className="relative text-center">
        <div className="font-en font-extrabold text-[6rem] md:text-[9rem] leading-none grad-text tracking-widest">
          404
        </div>
        <h1 className="mt-4 text-2xl md:text-3xl font-extrabold">
          این صفحه هنوز <span className="grad-text">ریلیز نشده!</span>
        </h1>
        <p className="mt-4 text-dim leading-8 max-w-md mx-auto">
          دنبال چیزی بودی که در نسخهٔ فعلی ورتکس وجود ندارد. شاید در DLCهای
          بعدی اضافه شود!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-acc">
            بازگشت به خانه
          </Link>
          <Link href="/store" className="btn-ghost">
            رفتن به فروشگاه
          </Link>
        </div>
      </div>
    </div>
  );
}
