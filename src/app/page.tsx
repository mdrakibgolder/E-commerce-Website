import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/currency";
import { AddToCartButton } from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container py-8">
      <section className="hero-lab card mb-12 overflow-hidden p-6 md:p-8">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="relative z-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c2410c]">Premium Store</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight md:text-6xl">
              Quality Products for Every Lifestyle
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-gray-700">
              Discover our curated collection of products designed to enhance your life. From work essentials to travel gear.
            </p>
            <Link href="/catalog" className="btn btn-primary mt-6 inline-block">
              Explore All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl font-black tracking-tight mb-6">New Arrivals</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <article key={product.id} className="card product-tile overflow-hidden p-3">
            <Link href={`/products/${product.slug}`}>
              <div className="relative h-52 overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            </Link>
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a3412]">Artifact {index + 1}</span>
                <span className="rounded-full border border-[#eadcc5] px-2 py-0.5 text-xs">Aura Ready</span>
              </div>
              <h2 className="text-lg font-bold">{product.name}</h2>
              <p className="mt-1 text-sm text-gray-600">{product.description}</p>
              <p className="mt-2 text-sm font-semibold">{formatCurrency(product.price)}</p>
              <AddToCartButton productId={product.id} />
            </div>
          </article>
        ))}
        </div>
      </section>
    </div>
  );
}
