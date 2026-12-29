"use client";

import { useEffect, useRef, useState } from "react";
import { toFa } from "@/lib/format";
import { IconStar } from "./Icons";

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Section heading ---------- */
export function SectionTitle({
  kicker,
  title,
  desc,
  center = false,
}: {
  kicker: string;
  title: React.ReactNode;
  desc?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <div
        className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-acc" />
        <span className="text-acc text-sm font-bold tracking-wide">{kicker}</span>
        {center && <span className="h-px w-8 bg-acc" />}
      </div>
      <h2 className="mt-3 text-3xl md:text-[2.6rem] font-extrabold leading-tight">
        {title}
      </h2>
      {desc && (
        <p className={`mt-4 text-dim leading-8 max-w-2xl ${center ? "mx-auto" : ""}`}>
          {desc}
        </p>
      )}
    </Reveal>
  );
}

/* ---------- Rating stars ---------- */
export function Stars({ value, size = 15 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-acc" dir="ltr">
      {[1, 2, 3, 4, 5].map((i) => (
        <IconStar
          key={i}
          size={size}
          className={i <= Math.round(value) ? "opacity-100" : "opacity-25"}
        />
      ))}
    </span>
  );
}

/* ---------- Price ---------- */
export function Price({
  value,
  old,
  big = false,
}: {
  value: number;
  old?: number;
  big?: boolean;
}) {
  return (
    <div className="flex items-baseline gap-2 flex-wrap">
      {old && (
        <span className="text-dim line-through text-xs md:text-sm">
          {toFa(old)}
        </span>
      )}
      <span
        className={`font-extrabold ${big ? "text-2xl md:text-3xl" : "text-[0.95rem] sm:text-lg"}`}
      >
        {toFa(value)}
        <span className="text-dim font-medium text-[0.65rem] sm:text-xs md:text-sm mr-1">
          تومان
        </span>
      </span>
    </div>
  );
}

/* ---------- Count-up stat ---------- */
export function StatCounter({
  to,
  suffix = "",
  label,
}: {
  to: number;
  suffix?: string;
  label: string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-extrabold text-3xl md:text-[2.7rem] grad-text">
        {toFa(val)}
        <span className="font-en">{suffix}</span>
      </div>
      <div className="mt-1 text-dim text-sm">{label}</div>
    </div>
  );
}

/* ---------- Logo ---------- */
export function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="vlg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--acc)" />
          <stop offset="1" stopColor="var(--acc2)" />
        </linearGradient>
      </defs>
      <path
        d="M24 3 43 14v20L24 45 5 34V14L24 3z"
        fill="none"
        stroke="url(#vlg)"
        strokeWidth="2.6"
      />
      <path
        d="M24 13a11 11 0 1 0 11 11h-5.5A5.5 5.5 0 1 1 24 18.5V13z"
        fill="url(#vlg)"
      />
      <circle cx="24" cy="24" r="3" fill="var(--bg)" />
    </svg>
  );
}
