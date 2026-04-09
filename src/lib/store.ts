import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import { getCartFromRedis, saveCartToRedis, type CartLineItem } from "@/lib/redis";

export type CartProductLine = CartLineItem & {
  name: string;
  price: number;
  imageUrl: string;
  slug: string;
  lineTotal: number;
};

export async function getOrCreateCartId() {
  const cookieStore = await cookies();
  let cartId = cookieStore.get("cart_id")?.value;

  if (!cartId) {
    cartId = randomUUID();
    cookieStore.set("cart_id", cartId, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  return cartId;
}

export async function getCartItems() {
  const cartId = await getOrCreateCartId();
  let cartItems = (await getCartFromRedis(cartId)) ?? [];
  
  // Fallback to cookie if Redis is unavailable
  if (cartItems.length === 0) {
    try {
      const cookieStore = await cookies();
      const cartData = cookieStore.get("cart_data")?.value;
      if (cartData) {
        cartItems = JSON.parse(cartData);
      }
    } catch (err) {
      console.error("Error reading cart from cookie:", err);
    }
  }
  
  return { cartId, cartItems };
}

export async function getHydratedCart() {
  const { cartItems } = await getCartItems();

  if (cartItems.length === 0) {
    return {
      items: [] as CartProductLine[],
      subtotal: 0,
      shipping: 0,
      tax: 0,
      total: 0,
    };
  }

  const products = await prisma.product.findMany({
    where: {
      id: {
        in: cartItems.map((item) => item.productId),
      },
      isActive: true,
    },
  });

  const items: CartProductLine[] = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;

      return {
        ...item,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        slug: product.slug,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((item): item is CartProductLine => Boolean(item));

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal > 0 ? 800 : 0;
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + shipping + tax;

  return {
    items,
    subtotal,
    shipping,
    tax,
    total,
  };
}

export async function saveCart(items: CartLineItem[]) {
  const cartId = await getOrCreateCartId();
  await saveCartToRedis(cartId, items);
  
  // Also save to cookie as fallback
  try {
    const cookieStore = await cookies();
    cookieStore.set("cart_data", JSON.stringify(items), {
      httpOnly: false,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  } catch (err) {
    console.error("Error saving cart to cookie:", err);
  }
}
