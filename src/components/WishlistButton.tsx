"use client";

import { useState, useEffect } from "react";
import { addToWishlist, removeFromWishlist, isInWishlist } from "@/lib/supabase-mock";

type Props = {
  productId: string;
  name: string;
  price: number;
  image: string;
};

export function WishlistButton({ productId, name, price, image }: Props) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsWishlisted(isInWishlist(productId));
  }, [productId]);

  function handleToggle() {
    if (isWishlisted) {
      removeFromWishlist(productId);
      setIsWishlisted(false);
    } else {
      addToWishlist({ productId, name, price, image, addedAt: Date.now() });
      setIsWishlisted(true);
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={!isMounted}
      className={`w-full px-3 py-2 rounded-lg text-sm font-semibold ${
        isWishlisted
          ? "bg-red-100 text-red-700 border border-red-300"
          : "bg-white border border-[#e9ddc9] text-gray-700 hover:border-[#d95f2a]"
      } ${!isMounted ? "opacity-50 cursor-not-allowed" : ""}`}
      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isWishlisted ? "♡ In Wishlist" : "♡ Add to Wishlist"}
    </button>
  );
}
