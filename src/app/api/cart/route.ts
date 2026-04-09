import { NextResponse } from "next/server";
import { z } from "zod";
import { getCartItems, saveCart } from "@/lib/store";

const updateSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int(),
});

export async function GET() {
  try {
    const { cartItems } = await getCartItems();
    return NextResponse.json({ items: cartItems }, { status: 200 });
  } catch (err) {
    console.error("Cart GET error:", err);
    return NextResponse.json({ message: "Failed to get cart", error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ message: "Invalid JSON in request body" }, { status: 400 });
    }
    
    const parsed = updateSchema.safeParse(body);

    if (!parsed.success) {
      console.warn("Invalid cart payload:", parsed.error);
      return NextResponse.json({ message: "Invalid cart payload" }, { status: 400 });
    }

    const { cartItems } = await getCartItems();
    const existing = cartItems.find((item) => item.productId === parsed.data.productId);

    const updated = existing
      ? cartItems.map((item) =>
          item.productId === parsed.data.productId
            ? { ...item, quantity: item.quantity + Math.max(1, parsed.data.quantity) }
            : item,
        )
      : [...cartItems, { productId: parsed.data.productId, quantity: Math.max(1, parsed.data.quantity) }];

    await saveCart(updated);
    console.log("Cart updated successfully, total items:", updated.length);

    return NextResponse.json({ items: updated }, { status: 200 });
  } catch (err) {
    console.error("Cart POST error:", err);
    return NextResponse.json({ message: "Failed to add item: " + String(err) }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ message: "Invalid JSON in request body" }, { status: 400 });
    }
    
    const parsed = updateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid cart payload" }, { status: 400 });
    }

    const { cartItems } = await getCartItems();

    const updated =
      parsed.data.quantity <= 0
        ? cartItems.filter((item) => item.productId !== parsed.data.productId)
        : cartItems.map((item) =>
            item.productId === parsed.data.productId ? { ...item, quantity: parsed.data.quantity } : item,
          );

    await saveCart(updated);

    return NextResponse.json({ items: updated }, { status: 200 });
  } catch (err) {
    console.error("Cart PUT error:", err);
    return NextResponse.json({ message: "Failed to update cart: " + String(err) }, { status: 500 });
  }
}
