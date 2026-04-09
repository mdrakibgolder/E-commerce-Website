import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { getHydratedCart, saveCart } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const cart = await getHydratedCart();
    if (cart.items.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    // Check stock availability
    for (const item of cart.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });
      if (!product || product.stock < item.quantity) {
        return NextResponse.json(
          { message: `${product?.name || "Product"} is out of stock` },
          { status: 400 }
        );
      }
    }

    const order = await prisma.order.create({
      data: {
        userId: session.sub,
        status: "PENDING",
        subtotal: cart.subtotal,
        shipping: cart.shipping,
        tax: cart.tax,
        total: cart.total,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.price,
          })),
        },
      },
    });

    const origin = new URL(request.url).origin;
    const appUrl = process.env.APP_URL?.trim() || origin;
    const successUrl = `${appUrl}/checkout/success`;
    const cancelUrl = `${appUrl}/cart`;

    const stripe = getStripe();
    const checkout = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: successUrl,
      cancel_url: cancelUrl,
      line_items: cart.items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
          },
          unit_amount: item.price,
        },
      })),
      metadata: {
        orderId: order.id,
        userId: session.sub,
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: {
        stripePaymentId: checkout.id,
      },
    });

    await saveCart([]);

    return NextResponse.json({ url: checkout.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
