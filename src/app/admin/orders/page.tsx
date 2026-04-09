import { redirect } from "next/navigation";
import { getCurrentSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminOrderManager } from "@/components/AdminOrderManager";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const session = await getCurrentSession();

  if (!session || !isAdminRole(session.role)) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  return (
    <div className="container py-8">
      <h1 className="mb-4 text-3xl font-black tracking-tight">Admin Orders</h1>
      <AdminOrderManager initialOrders={orders} />
    </div>
  );
}
