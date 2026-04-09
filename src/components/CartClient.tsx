"use client";

import { useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/currency";

type CartItem = {
  productId: string;
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
  lineTotal: number;
};

type Props = {
  initialItems: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
};

export function CartClient({ initialItems, subtotal, shipping, tax, total }: Props) {
  const [items, setItems] = useState(initialItems);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function updateQuantity(productId: string, quantity: number) {
    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/cart", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId, quantity }),
      });

      if (!res.ok) {
        throw new Error("Failed to update cart");
      }

      if (quantity <= 0) {
        setItems((prev) => prev.filter((item) => item.productId !== productId));
      } else {
        setItems((prev) =>
          prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity, lineTotal: item.price * quantity }
              : item,
          ),
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update cart");
    } finally {
      setBusy(false);
    }
  }

  async function checkout() {
    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Checkout failed");
      }

      const json = (await res.json()) as { url?: string };
      if (json.url) {
        window.location.href = json.url;
        return;
      }

      throw new Error("No checkout URL received");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
      <div className="space-y-3">
        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 p-3">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}
        {items.length === 0 ? (
          <div className="card p-6 text-center">
            <p className="text-gray-600 mb-4">Your cart is empty</p>
            <Link href="/catalog" className="btn btn-primary inline-block">
              Continue Shopping
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <article key={item.productId} className="card flex items-center justify-between gap-4 p-4">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-600">{formatCurrency(item.price)} each</p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  className="btn btn-muted" 
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  disabled={busy}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button 
                  className="btn btn-muted" 
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  disabled={busy}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <aside className="card h-fit p-4 sticky top-32">
        <h3 className="text-lg font-bold">Summary</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatCurrency(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{formatCurrency(shipping)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Tax</dt>
            <dd>{formatCurrency(tax)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-[#e9ddc9] pt-2 font-semibold">
            <dt>Total</dt>
            <dd>{formatCurrency(total)}</dd>
          </div>
        </dl>
        <button 
          className="btn btn-primary mt-4 w-full" 
          onClick={checkout} 
          disabled={busy || items.length === 0}
          aria-busy={busy}
        >
          {busy ? "Processing..." : "Checkout with Stripe"}
        </button>
      </aside>
    </section>
  );
}
