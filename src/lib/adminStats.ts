import { prisma } from "@/lib/prisma";

export async function getAdminStats() {
  const totalRevenue = await prisma.order.aggregate({
    where: { status: { not: "CANCELLED" } },
    _sum: { total: true },
  });

  const totalOrders = await prisma.order.count({
    where: { status: { not: "CANCELLED" } },
  });

  const totalProducts = await prisma.product.count();

  const totalCustomers = await prisma.user.count({
    where: { role: "CUSTOMER" },
  });

  const recentOrders = await prisma.order.findMany({
    where: { status: { not: "CANCELLED" } },
    include: {
      user: {
        select: { name: true, email: true },
      },
      items: true,
    },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return {
    totalRevenue: totalRevenue._sum.total || 0,
    totalOrders,
    totalProducts,
    totalCustomers,
    recentOrders,
  };
}
