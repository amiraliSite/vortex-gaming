"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { bySlug } from "./products";

/* ---------------- Theme ---------------- */
export type AccentKey = "green" | "purple" | "cyan" | "red" | "amber";

export const ACCENTS: { key: AccentKey; label: string; color: string }[] = [
  { key: "green", label: "سبز نئون", color: "#1fe584" },
  { key: "purple", label: "بنفش کهکشانی", color: "#a06bff" },
  { key: "cyan", label: "فیروزه‌ای", color: "#17c8ea" },
  { key: "red", label: "قرمز بحرانی", color: "#ff4d6d" },
  { key: "amber", label: "نارنجی آتش", color: "#ff9f2e" },
];

type ThemeCtx = {
  theme: "dark" | "light";
  accent: AccentKey;
  toggleTheme: () => void;
  setAccent: (a: AccentKey) => void;
  mounted: boolean;
};
const ThemeContext = createContext<ThemeCtx | null>(null);

/* ---------------- Auth ---------------- */
export type User = { name: string };
type AuthCtx = {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
  mounted: boolean;
};
const AuthContext = createContext<AuthCtx | null>(null);

/* ---------------- Cart ---------------- */
export type CartItem = { slug: string; qty: number };
type CartCtx = {
  items: CartItem[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  has: (slug: string) => boolean;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  mounted: boolean;
};
const CartContext = createContext<CartCtx | null>(null);

/* ---------------- Provider ---------------- */
export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [accent, setAccentState] = useState<AccentKey>("green");
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const t = localStorage.getItem("vortex-theme");
      if (t === "light" || t === "dark") setTheme(t);
      const a = localStorage.getItem("vortex-accent") as AccentKey | null;
      if (a && ACCENTS.some((x) => x.key === a)) setAccentState(a);
      const u = localStorage.getItem("vortex-user");
      if (u) setUser(JSON.parse(u));
      const c = localStorage.getItem("vortex-cart");
      if (c) {
        const parsed = JSON.parse(c);
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => bySlug(i.slug)));
      }
    } catch {
      /* ignore */
    }
    setMounted(true);
  }, []);

  // apply theme to <html>
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accent;
    localStorage.setItem("vortex-theme", theme);
    localStorage.setItem("vortex-accent", accent);
  }, [theme, accent, mounted]);

  useEffect(() => {
    if (mounted) localStorage.setItem("vortex-user", JSON.stringify(user));
  }, [user, mounted]);

  useEffect(() => {
    if (mounted) localStorage.setItem("vortex-cart", JSON.stringify(items));
  }, [items, mounted]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );
  const setAccent = useCallback((a: AccentKey) => setAccentState(a), []);
  const login = useCallback((name: string) => setUser({ name }), []);
  const logout = useCallback(() => setUser(null), []);

  const add = useCallback((slug: string) => {
    setItems((list) =>
      list.some((i) => i.slug === slug)
        ? list.map((i) => (i.slug === slug ? { ...i, qty: i.qty + 1 } : i))
        : [...list, { slug, qty: 1 }]
    );
  }, []);
  const remove = useCallback(
    (slug: string) => setItems((list) => list.filter((i) => i.slug !== slug)),
    []
  );
  const setQty = useCallback((slug: string, qty: number) => {
    setItems((list) =>
      qty <= 0
        ? list.filter((i) => i.slug !== slug)
        : list.map((i) => (i.slug === slug ? { ...i, qty } : i))
    );
  }, []);
  const clear = useCallback(() => setItems([]), []);

  const cartValue = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => {
      const p = bySlug(i.slug);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
    return {
      items,
      add,
      remove,
      setQty,
      clear,
      has: (slug) => items.some((i) => i.slug === slug),
      count,
      total,
      open,
      setOpen,
      mounted,
    };
  }, [items, add, remove, setQty, clear, open, mounted]);

  return (
    <ThemeContext.Provider
      value={{ theme, accent, toggleTheme, setAccent, mounted }}
    >
      <AuthContext.Provider value={{ user, login, logout, mounted }}>
        <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
      </AuthContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme outside provider");
  return ctx;
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth outside provider");
  return ctx;
}
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart outside provider");
  return ctx;
}
