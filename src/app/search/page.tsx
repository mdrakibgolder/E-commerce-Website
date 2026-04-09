import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import { AddToCartButton } from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  const products = await (async () => {
    if (query.length > 0) {
      return await prisma.product.findMany({
        where: {
          isActive: true,
          OR: [{ name: { contains: query, mode: "insensitive" } }, { description: { contains: query, mode: "insensitive" } }],
        },
        include: { category: true },
        take: 20,
      });
    }
    return [];
  })();

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight">Search Results</h1>
        {query && (
          <p className="mt-2 text-gray-700">
            Found <strong>{products.length}</strong> {products.length === 1 ? "result" : "results"} for{" "}
            <strong className="text-[#d95f2a]">&quot;{query}&quot;</strong>
          </p>
        )}
      </div>

      <form className="card mb-8 p-4" method="get" action="/search">
        <input
          type="text"
          name="q"
          placeholder="Search products, categories, inspiration..."
          defaultValue={query}
          className="w-full rounded-lg border border-[#e9ddc9] bg-white p-3 text-lg"
          autoFocus
        />
        <button type="submit" className="btn btn-primary mt-3 w-full">
          Search
        </button>
      </form>

      {query && products.length === 0 && (
        <div className="rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-12 text-center">
          <p className="text-lg font-semibold">No products found.</p>
          <p className="mt-1 text-sm text-gray-700">Try different search terms or browse our categories.</p>
          <Link href="/catalog" className="btn btn-primary mt-4 inline-block">
            Browse catalog
          </Link>
        </div>
      )}

      {query && products.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="card overflow-hidden">
              <Link href={`/products/${product.slug}`}>
                <div className="relative h-56 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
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
                <AddToCartButton productId={product.id} />
              </div>
            </article>
          ))}
        </div>
      )}

      {!query && (
        <div className="rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-12 text-center">
          <p className="text-lg font-semibold">Enter a search term to get started.</p>
          <p className="mt-1 text-sm text-gray-700">Search by product name, category, or description.</p>
        </div>
      )}
    </div>
  );
}
