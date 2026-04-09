import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    include: { orders: { take: 5, orderBy: { createdAt: "desc" } } },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight">My Account</h1>
        <p className="mt-2 text-gray-700">Manage your profile and orders.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="card p-6 lg:col-span-1">
          <h2 className="text-xl font-bold">Profile</h2>
          <div className="mt-4 space-y-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-600">Name</p>
              <p className="mt-1 text-lg font-semibold">{user.name}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-600">Email</p>
              <p className="mt-1 text-lg font-semibold">{user.email}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-600">Account Type</p>
              <p className="mt-1 text-lg font-semibold capitalize">{user.role.toLowerCase()}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-600">Member Since</p>
              <p className="mt-1 text-lg font-semibold">{new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <form action="/api/auth/logout" method="post" className="mt-6">
            <button className="btn btn-muted w-full">Sign out</button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <Link href="/orders" className="text-sm font-semibold text-[#d95f2a]">
              View all
            </Link>
          </div>

          {user.orders.length === 0 ? (
            <div className="mt-4 rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-6 text-center">
              <p className="text-sm text-gray-600">No orders yet.</p>
              <Link href="/catalog" className="btn btn-primary mt-3 inline-block">
                Start shopping
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {user.orders.map((order) => (
                <div key={order.id} className="rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
                      <p className="mt-1 text-xs text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString()} at{" "}
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${(order.total / 100).toFixed(2)}</p>
                      <p
                        className={`mt-1 text-xs font-bold uppercase tracking-[0.08em] ${
                          order.status === "PAID"
                            ? "text-green-700"
                            : order.status === "SHIPPED"
                              ? "text-blue-700"
                              : order.status === "DELIVERED"
                                ? "text-emerald-700"
                                : "text-amber-700"
                        }`}
                      >
                        {order.status}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
