import type { ReactNode } from "react";

type P = { size?: number; className?: string; strokeWidth?: number };

function S({
  size = 20,
  className,
  strokeWidth = 1.9,
  children,
  fill = "none",
}: P & { children: ReactNode; fill?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const IconMenu = (p: P) => (
  <S {...p}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </S>
);
export const IconX = (p: P) => (
  <S {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </S>
);
export const IconSun = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </S>
);
export const IconMoon = (p: P) => (
  <S {...p}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </S>
);
export const IconPalette = (p: P) => (
  <S {...p}>
    <path d="M12 22a10 10 0 1 1 10-10c0 1.7-1.3 3-3 3h-2.2a2 2 0 0 0-1.5 3.3c.3.4.5.9.5 1.4a2.3 2.3 0 0 1-2.3 2.3z" />
    <circle cx="7.5" cy="11.5" r="1" fill="currentColor" />
    <circle cx="10.5" cy="7.5" r="1" fill="currentColor" />
    <circle cx="15" cy="7.5" r="1" fill="currentColor" />
    <circle cx="17.5" cy="11.5" r="1" fill="currentColor" />
  </S>
);
export const IconBag = (p: P) => (
  <S {...p}>
    <path d="M6 7h12l1.2 12.2a1.6 1.6 0 0 1-1.6 1.8H6.4a1.6 1.6 0 0 1-1.6-1.8L6 7z" />
    <path d="M9 10V6a3 3 0 0 1 6 0v4" />
  </S>
);
export const IconUser = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 21a7 7 0 0 1 14 0" />
  </S>
);
export const IconSearch = (p: P) => (
  <S {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </S>
);
export const IconStar = (p: P) => (
  <S {...p} fill="currentColor" strokeWidth={0}>
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
  </S>
);
export const IconStarHalf = (p: P) => (
  <S {...p}>
    <defs>
      <linearGradient id="halfg">
        <stop offset="50%" stopColor="currentColor" />
        <stop offset="50%" stopColor="transparent" />
      </linearGradient>
    </defs>
    <path
      d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"
      fill="url(#halfg)"
      strokeWidth="1"
    />
  </S>
);
export const IconCheck = (p: P) => (
  <S {...p}>
    <path d="M20 6 9 17l-5-5" />
  </S>
);
export const IconCheckCircle = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m8.5 12.2 2.5 2.5 4.8-5" />
  </S>
);
export const IconPlay = (p: P) => (
  <S {...p} fill="currentColor" strokeWidth={0}>
    <path d="M8 5.5v13a1 1 0 0 0 1.54.84l10-6.5a1 1 0 0 0 0-1.68l-10-6.5A1 1 0 0 0 8 5.5z" />
  </S>
);
export const IconChevronLeft = (p: P) => (
  <S {...p}>
    <path d="m15 18-6-6 6-6" />
  </S>
);
export const IconChevronDown = (p: P) => (
  <S {...p}>
    <path d="m6 9 6 6 6-6" />
  </S>
);
export const IconArrowLeft = (p: P) => (
  <S {...p}>
    <path d="M19 12H5m7 7-7-7 7-7" />
  </S>
);
export const IconPlus = (p: P) => (
  <S {...p}>
    <path d="M12 5v14M5 12h14" />
  </S>
);
export const IconMinus = (p: P) => (
  <S {...p}>
    <path d="M5 12h14" />
  </S>
);
export const IconTrash = (p: P) => (
  <S {...p}>
    <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 1.8H7A2 2 0 0 1 5 20L4 6" />
    <path d="M10 11v6M14 11v6" />
  </S>
);
export const IconGamepad = (p: P) => (
  <S {...p}>
    <path d="M6.4 6h11.2a4.6 4.6 0 0 1 4.53 3.76c.32 1.87.87 5.2.87 6.74a2.9 2.9 0 0 1-2.9 2.9c-1.1 0-1.7-.6-2.3-1.2l-1.3-1.4a1.9 1.9 0 0 0-1.4-.6H9.9a1.9 1.9 0 0 0-1.4.6l-1.3 1.4c-.6.6-1.2 1.2-2.3 1.2A2.9 2.9 0 0 1 2 16.5c0-1.54.55-4.87.87-6.74A4.6 4.6 0 0 1 6.4 6z" />
    <path d="M7.5 10.5v3M6 12h3M15.5 11h.01M18 13h.01" />
  </S>
);
export const IconCpu = (p: P) => (
  <S {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
  </S>
);
export const IconZap = (p: P) => (
  <S {...p}>
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
  </S>
);
export const IconShield = (p: P) => (
  <S {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </S>
);
export const IconGlobe = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </S>
);
export const IconHeart = (p: P) => (
  <S {...p}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </S>
);
export const IconInstagram = (p: P) => (
  <S {...p}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <path d="M17.4 6.6h.01" />
  </S>
);
export const IconTelegram = (p: P) => (
  <S {...p}>
    <path d="m22 3-7 20-4-9-9-4 20-7z" />
    <path d="M22 3 11 14" />
  </S>
);
export const IconYoutube = (p: P) => (
  <S {...p}>
    <path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <path d="m10 15 5-3-5-3v6z" />
  </S>
);
export const IconLinkedin = (p: P) => (
  <S {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v1.2A6 6 0 0 1 16 8z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </S>
);
export const IconTrophy = (p: P) => (
  <S {...p}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6m12 5h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" />
    <path d="M10 14.7V17c0 .6-.5 1-1 1.2-1.2.6-2 2-2 3.8h10c0-1.8-.8-3.2-2-3.8-.5-.2-1-.6-1-1.2v-2.3" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
  </S>
);
export const IconRocket = (p: P) => (
  <S {...p}>
    <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.18 2.18 0 0 0-2.9-.1z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-4 12.9 12.9 0 0 1 11-6c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z" />
    <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0m3 7v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
  </S>
);
export const IconCrosshair = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M22 12h-4M6 12H2M12 6V2M12 22v-4" />
  </S>
);
export const IconGhost = (p: P) => (
  <S {...p}>
    <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" />
    <path d="M9 10h.01M15 10h.01" />
  </S>
);
export const IconSword = (p: P) => (
  <S {...p}>
    <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
    <path d="m13 19 6-6M16 16l4 4M19 21l2-2" />
  </S>
);
export const IconGauge = (p: P) => (
  <S {...p}>
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </S>
);
export const IconSparkles = (p: P) => (
  <S {...p}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15zM5 16l.7 1.6L7.4 18l-1.7.7L5 20.4l-.7-1.7L2.6 18l1.7-.4L5 16z" />
  </S>
);
export const IconHeadphones = (p: P) => (
  <S {...p}>
    <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
    <path d="M3 14h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 6 20H4.5A1.5 1.5 0 0 1 3 18.5V14zm18 0h-3a1.5 1.5 0 0 0-1.5 1.5v3A1.5 1.5 0 0 0 18 20h1.5a1.5 1.5 0 0 0 1.5-1.5V14z" />
  </S>
);
export const IconCloud = (p: P) => (
  <S {...p}>
    <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z" />
  </S>
);
export const IconMonitor = (p: P) => (
  <S {...p}>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </S>
);
export const IconLock = (p: P) => (
  <S {...p}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </S>
);
export const IconEye = (p: P) => (
  <S {...p}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </S>
);
export const IconEyeOff = (p: P) => (
  <S {...p}>
    <path d="M2 12s3.5-7 10-7c2 0 3.8.7 5.2 1.6M22 12s-3.5 7-10 7c-2 0-3.8-.7-5.2-1.6M3 3l18 18" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </S>
);
export const IconMail = (p: P) => (
  <S {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 5L2 7" />
  </S>
);
export const IconWallet = (p: P) => (
  <S {...p}>
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v13a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z" />
  </S>
);
export const IconCard = (p: P) => (
  <S {...p}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20" />
  </S>
);
export const IconTruck = (p: P) => (
  <S {...p}>
    <path d="M14 17V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1" />
    <path d="M14 8h3.6a1 1 0 0 1 .8.4l2.4 3.2a1 1 0 0 1 .2.6V17a1 1 0 0 1-1 1h-1" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
    <path d="M9 18h6" />
  </S>
);
export const IconUsers = (p: P) => (
  <S {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
  </S>
);
export const IconGift = (p: P) => (
  <S {...p}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
  </S>
);
export const IconSend = (p: P) => (
  <S {...p}>
    <path d="m22 3-7 20-4-9-9-4 20-7z" />
    <path d="M22 3 11 14" />
  </S>
);
export const IconLogout = (p: P) => (
  <S {...p}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5M21 12H9" />
  </S>
);
export const IconFlame = (p: P) => (
  <S {...p}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </S>
);
