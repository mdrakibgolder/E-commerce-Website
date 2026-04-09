"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getFullWishlist, removeFromWishlist } from "@/lib/supabase-mock";
import { formatCurrency } from "@/lib/currency";
import { useCart } from "@/lib/zustandCart";

type WishlistItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  addedAt: number;
};

export default function WishlistPage() {
  const { addItem } = useCart();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setItems(getFullWishlist());
    setIsLoading(false);
  }, []);

  function handleRemove(productId: string) {
    removeFromWishlist(productId);
    setItems(getFullWishlist());
  }

  function handleAddToCart(item: WishlistItem) {
    addItem({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
    });
  }

  if (isLoading) {
    return (
      <div className="container py-8">
        <p className="text-center text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight">My Wishlist</h1>
        <p className="mt-2 text-gray-700">{items.length} items saved</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-12 text-center">
          <p className="text-lg font-semibold">Your wishlist is empty.</p>
          <p className="mt-1 text-sm text-gray-700">Save items to your wishlist to view them later.</p>
          <Link href="/catalog" className="btn btn-primary mt-4 inline-block">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.productId} className="card overflow-hidden">
              <Link href={`/products/${item.productId}`}>
                <div className="relative h-56 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </Link>
              <div className="p-4">
                <h2 className="text-lg font-bold line-clamp-2">{item.name}</h2>
                <p className="mt-2 text-lg font-semibold">{formatCurrency(item.price)}</p>
                <p className="mt-1 text-xs text-gray-500">
                  Saved {new Date(item.addedAt).toLocaleDateString()}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="btn btn-primary flex-1"
                  >
                    Add to cart
                  </button>
                  <button
                    onClick={() => handleRemove(item.productId)}
                    className="btn btn-muted"
                    title="Remove from wishlist"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
