"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { MENU } from "@/lib/menu";

export default function CartPage() {
  const { items, setQuantity, remove, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{ id: string; total: number } | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const lines = items
    .map((ci) => {
      const item = MENU.find((m) => m.slug === ci.slug);
      return item ? { ...ci, item, subtotal: item.price * ci.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const total = lines.reduce((sum, l) => sum + l.subtotal, 0);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name, phone, address, notes: notes || undefined },
          items: lines.map((l) => ({
            slug: l.slug,
            name: l.item.name,
            price: l.item.price,
            quantity: l.quantity,
          })),
          total,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Checkout failed");
      }
      const order = await res.json();
      setConfirmation({ id: order.id, total: order.total });
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 mx-auto mb-6 flex items-center justify-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#059669"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Order placed</h1>
        <p className="text-stone-600 mb-1">
          Confirmation:{" "}
          <span className="font-mono font-semibold">{confirmation.id}</span>
        </p>
        <p className="text-stone-600 mb-8">
          Total: <span className="font-semibold">${confirmation.total.toFixed(2)}</span>
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition"
        >
          Back to menu
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-stone-900 mb-3">Your cart is empty</h1>
        <p className="text-stone-600 mb-8">Browse the menu to add some dishes.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition"
        >
          View menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-stone-900 mb-8">Your order</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {lines.map((l) => (
            <div
              key={l.slug}
              className="flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-3"
            >
              <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-stone-100">
                <Image
                  src={l.item.image}
                  alt={l.item.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-stone-900 truncate">{l.item.name}</h3>
                <p className="text-sm text-stone-500">${l.item.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setQuantity(l.slug, l.quantity - 1)}
                  className="w-8 h-8 rounded-md border border-stone-300 hover:bg-stone-100 transition flex items-center justify-center"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-8 text-center font-medium">{l.quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(l.slug, l.quantity + 1)}
                  className="w-8 h-8 rounded-md border border-stone-300 hover:bg-stone-100 transition flex items-center justify-center"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <div className="w-20 text-right font-semibold text-stone-900">
                ${l.subtotal.toFixed(2)}
              </div>
              <button
                type="button"
                onClick={() => remove(l.slug)}
                className="text-stone-400 hover:text-red-600 transition p-2"
                aria-label="Remove item"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleCheckout}
          className="bg-white border border-stone-200 rounded-2xl p-6 h-fit space-y-4"
        >
          <h2 className="text-lg font-bold text-stone-900">Delivery details</h2>
          <Field label="Name">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </Field>
          <Field label="Phone">
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </Field>
          <Field label="Address">
            <textarea
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </Field>
          <Field label="Notes (optional)">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </Field>
          <div className="border-t border-stone-200 pt-4 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition disabled:opacity-50"
          >
            {submitting ? "Placing order..." : "Place order"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-stone-700 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
