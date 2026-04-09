import { redirect } from "next/navigation";
import { getCurrentSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminProductManager } from "@/components/AdminProductManager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const session = await getCurrentSession();

  if (!session || !isAdminRole(session.role)) {
    redirect("/login");
  }

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      stock: true,
    },
  });

  return (
    <div className="container py-8">
      <h1 className="mb-4 text-3xl font-black tracking-tight">Admin Products</h1>
      <AdminProductManager initialProducts={products} />
    </div>
  );
}
