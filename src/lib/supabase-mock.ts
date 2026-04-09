/**
 * Mock wishlist store using localStorage for client-side persistence.
 * In production, this would use a real database.
 */

export type WishlistItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  addedAt: number;
};

const WISHLIST_KEY = "loommarket-wishlist";

function getWishlist(): WishlistItem[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(WISHLIST_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveWishlist(items: WishlistItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
}

export function addToWishlist(item: WishlistItem) {
  const list = getWishlist();
  const exists = list.some((i) => i.productId === item.productId);
  if (!exists) {
    list.push({ ...item, addedAt: Date.now() });
    saveWishlist(list);
  }
}

export function removeFromWishlist(productId: string) {
  const list = getWishlist().filter((i) => i.productId !== productId);
  saveWishlist(list);
}

export function isInWishlist(productId: string): boolean {
  return getWishlist().some((i) => i.productId === productId);
}

export function getFullWishlist(): WishlistItem[] {
  return getWishlist();
}
