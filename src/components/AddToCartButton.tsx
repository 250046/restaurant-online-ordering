"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function AddToCartButton({ slug }: { slug: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        add(slug);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
      className="w-full md:w-auto px-8 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition disabled:opacity-50"
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
