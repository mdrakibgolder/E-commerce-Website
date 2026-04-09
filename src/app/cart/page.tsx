import { CartClient } from "@/components/CartClient";
import { getHydratedCart } from "@/lib/store";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

function CartSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-[2fr_1fr] animate-pulse">
      <div className="space-y-3">
        <div className="card h-24 bg-gray-200" />
        <div className="card h-24 bg-gray-200" />
      </div>
      <div className="card h-40 bg-gray-200" />
    </div>
  );
}

async function CartContent() {
  try {
    const cart = await getHydratedCart();
    return (
      <CartClient
        initialItems={cart.items}
        subtotal={cart.subtotal}
        shipping={cart.shipping}
        tax={cart.tax}
        total={cart.total}
      />
    );
  } catch (err) {
    console.error("Error loading cart:", err);
    return (
      <div className="card p-6 text-center text-red-600">
        <p>Failed to load cart. Please refresh the page.</p>
      </div>
    );
  }
}

export default function CartPage() {
  return (
    <div className="container py-8">
      <h1 className="mb-4 text-3xl font-black tracking-tight">Your Cart</h1>
      <Suspense fallback={<CartSkeleton />}>
        <CartContent />
      </Suspense>
    </div>
  );
}
