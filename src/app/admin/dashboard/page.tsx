import { getAdminStats } from "@/lib/adminStats";
import { formatCurrency } from "@/lib/currency";
import { redirect } from "next/navigation";
import { getCurrentSession, isAdminRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getCurrentSession();

  if (!session || !isAdminRole(session.role)) {
    redirect("/login");
  }

  const stats = await getAdminStats();

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-black tracking-tight">Admin Dashboard</h1>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-600">Total Revenue</p>
          <p className="mt-2 text-3xl font-black">{formatCurrency(stats.totalRevenue)}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-600">Total Orders</p>
          <p className="mt-2 text-3xl font-black">{stats.totalOrders}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-600">Total Products</p>
          <p className="mt-2 text-3xl font-black">{stats.totalProducts}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-600">Total Customers</p>
          <p className="mt-2 text-3xl font-black">{stats.totalCustomers}</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Recent Orders</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-[#e9ddc9] bg-[#fff9ef]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Order ID</th>
                <th className="text-left px-4 py-3 font-semibold">Customer</th>
                <th className="text-left px-4 py-3 font-semibold">Items</th>
                <th className="text-left px-4 py-3 font-semibold">Total</th>
                <th className="text-left px-4 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#e9ddc9]">
                  <td className="px-4 py-3 font-mono text-xs">{order.id.slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-semibold">{order.user.name}</p>
                      <p className="text-gray-600">{order.user.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">{order.items.length} items</td>
                  <td className="px-4 py-3 font-semibold">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
