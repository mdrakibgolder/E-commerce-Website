import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/currency";
import { OrderStatusTimeline } from "@/components/OrderStatusTimeline";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: session.sub,
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight">Order History</h1>
        <p className="mt-2 text-gray-700">Track your purchases and shipping status.</p>
      </div>
      <div className="space-y-6">
        {orders.length === 0 && (
          <div className="rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-12 text-center">
            <p className="text-lg font-semibold">No orders yet.</p>
            <p className="mt-1 text-sm text-gray-700">Start shopping to see your orders here.</p>
            <Link href="/catalog" className="btn btn-primary mt-4 inline-block">
              Browse products
            </Link>
          </div>
        )}
        {orders.map((order) => (
          <article key={order.id} className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xl font-bold">Order #{order.id.slice(-8).toUpperCase()}</h2>
                <p className="text-xs text-gray-600 mt-1">{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{formatCurrency(order.total)}</p>
              </div>
            </div>
            
            <OrderStatusTimeline status={order.status as "PENDING" | "PAID" | "SHIPPED" | "DELIVERED"} />
            
            <div className="mt-6">
              <h3 className="font-bold text-sm uppercase tracking-[0.12em] text-gray-600">Items</h3>
              <ul className="mt-3 space-y-2">
                {order.items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                    <span className="text-sm">{item.product.name} × <strong>{item.quantity}</strong></span>
                    <span className="font-semibold">{formatCurrency(item.unitPrice * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
