"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function Header() {
  const { count } = useCart();
  return (
    <header className="border-b border-stone-200 bg-white sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="font-bold text-xl tracking-tight text-stone-900">
          Saffron <span className="text-brand-500">Bistro</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-6 text-sm">
          <Link href="/" className="text-stone-700 hover:text-brand-600 transition px-2 py-2">
            Menu
          </Link>
          <Link href="/orders" className="text-stone-700 hover:text-brand-600 transition px-2 py-2">
            Orders
          </Link>
          <Link
            href="/cart"
            className="px-4 py-2 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition"
          >
            Cart{count > 0 ? ` (${count})` : ""}
          </Link>
        </nav>
      </div>
    </header>
  );
}
