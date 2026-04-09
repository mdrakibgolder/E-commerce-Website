"use client";

import { OrderStatus } from "@prisma/client";
import { useState } from "react";

type Order = {
  id: string;
  status: OrderStatus;
  total: number;
  user: {
    email: string;
    name: string;
  };
};

type Props = {
  initialOrders: Order[];
};

const allStatuses = Object.values(OrderStatus);

export function AdminOrderManager({ initialOrders }: Props) {
  const [orders, setOrders] = useState(initialOrders);

  async function updateOrderStatus(id: string, status: OrderStatus) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    if (!res.ok) return;

    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
  }

  return (
    <section className="space-y-3">
      {orders.map((order) => (
        <article key={order.id} className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold">Order {order.id.slice(-8).toUpperCase()}</h3>
              <p className="text-xs text-gray-600">
                {order.user.name} ({order.user.email})
              </p>
            </div>
            <p className="text-sm font-semibold">${order.total / 100}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {allStatuses.map((status) => (
              <button
                key={status}
                className={status === order.status ? "btn btn-primary" : "btn btn-muted"}
                onClick={() => updateOrderStatus(order.id, status)}
              >
                {status}
              </button>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
