"use client";

import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/lib/types";
import { useCart } from "./CartProvider";
import { RatingStars } from "./RatingStars";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  return (
    <article className="group rounded-2xl bg-white border border-stone-200 overflow-hidden hover:shadow-lg hover:border-stone-300 transition-all">
      <Link
        href={`/menu/${item.slug}`}
        className="block relative aspect-[4/3] overflow-hidden bg-stone-100"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <Link href={`/menu/${item.slug}`} className="flex-1 min-w-0">
            <h3 className="font-semibold text-stone-900 leading-tight group-hover:text-brand-600 transition-colors">
              {item.name}
            </h3>
          </Link>
          <span className="font-bold text-stone-900 whitespace-nowrap">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-stone-600 line-clamp-2 mb-4 min-h-[2.5rem]">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <RatingStars rating={item.ratingAverage} count={item.ratingCount} />
          <button
            type="button"
            onClick={() => add(item.slug)}
            className="px-4 py-1.5 text-sm font-medium bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
