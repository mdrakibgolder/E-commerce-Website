"use client";

import { useState } from "react";

type Props = {
  productId: string;
};

export function AddToCartButton({ productId }: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function addToCart() {
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Unknown error" }));
        throw new Error(errorData.message || "Failed to add item");
      }

      const data = await res.json();
      if (!data.items) {
        throw new Error("Invalid response from server");
      }

      setMessage({ type: "success", text: "✓ Added to cart" });
      setTimeout(() => setMessage(null), 2000);
    } catch (error) {
      console.error("Add to cart error:", error);
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Could not add item",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-3">
      <button 
        className="btn btn-primary w-full" 
        onClick={addToCart} 
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? "Adding..." : "Add to cart"}
      </button>
      {message && (
        <p className={`mt-2 text-xs ${message.type === "success" ? "text-green-600" : "text-red-600"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
