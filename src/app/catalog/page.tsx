import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import { AddToCartButton } from "@/components/AddToCartButton";
import { WishlistButton } from "@/components/WishlistButton";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight">Catalog</h1>
        <p className="mt-2 text-gray-700">Browse our complete collection of products.</p>
      </div>

      {products.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-600">No products available at this time.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="card overflow-hidden">
              <Link href={`/products/${product.slug}`}>
                <div className="relative h-56 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {product.category && (
                    <span className="absolute top-2 right-2 bg-[#d95f2a] text-white text-xs font-bold px-2 py-1 rounded">
                      {product.category.name}
                    </span>
                  )}
                </div>
              </Link>
              <div className="p-4">
                <h2 className="text-lg font-bold">{product.name}</h2>
                <p className="mt-1 text-sm text-gray-600 line-clamp-2">{product.description}</p>
                <p className="mt-3 text-lg font-semibold">{formatCurrency(product.price)}</p>
                <p className="text-xs text-gray-500 mt-1">{product.stock} in stock</p>
                <div className="mt-3 flex gap-2">
                  <AddToCartButton productId={product.id} />
                  <WishlistButton productId={product.id} name={product.name} price={product.price} image={product.imageUrl} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
