import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentSession, isAdminRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const session = await getCurrentSession();

  if (!session || !isAdminRole(session.role)) {
    redirect("/login");
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-black tracking-tight">Admin Dashboard</h1>
      <p className="mt-2 text-sm text-gray-700">Manage your store with advanced tools.</p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <Link href="/admin/dashboard" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-xl font-bold">📊 Analytics</h2>
          <p className="mt-2 text-sm text-gray-600">View revenue, orders, and customer stats.</p>
        </Link>
        <Link href="/admin/products" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-xl font-bold">📦 Products</h2>
          <p className="mt-2 text-sm text-gray-600">Create, update, and manage your catalog.</p>
        </Link>
        <Link href="/admin/orders" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-xl font-bold">📋 Orders</h2>
          <p className="mt-2 text-sm text-gray-600">Review orders and update statuses.</p>
        </Link>
      </div>
    </div>
  );
}
