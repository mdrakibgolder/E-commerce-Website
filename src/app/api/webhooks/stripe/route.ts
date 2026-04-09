import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ message: "Missing webhook signature or secret" }, { status: 400 });
  }

  const payload = await request.text();

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(payload, signature, webhookSecret);
  } catch {
    return NextResponse.json({ message: "Invalid webhook signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: {
          items: true,
        },
      });

      if (!order) {
        return NextResponse.json({ message: "Order not found" }, { status: 404 });
      }

      if (order.status !== "PAID") {
        await prisma.$transaction(async (tx) => {
          for (const item of order.items) {
            const updated = await tx.product.updateMany({
              where: {
                id: item.productId,
                stock: {
                  gte: item.quantity,
                },
              },
              data: {
                stock: {
                  decrement: item.quantity,
                },
              },
            });

            if (updated.count === 0) {
              throw new Error(`Unable to decrement stock for product ${item.productId}`);
            }
          }

          await tx.order.update({
            where: { id: orderId },
            data: {
              status: "PAID",
              stripePaymentId: session.id,
            },
          });
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
