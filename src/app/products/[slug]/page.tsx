import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/currency";
import { AddToCartButton } from "@/components/AddToCartButton";
import { WishlistButton } from "@/components/WishlistButton";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = await prisma.product.findFirst({
    where: {
      OR: [{ slug }, { id: slug }],
    },
    include: { category: true },
  });

  if (!product || !product.isActive) {
    notFound();
  }
  
  const recommended = await prisma.product.findMany({
    where: { isActive: true, NOT: { id: product.id }, categoryId: product.categoryId },
    take: 4,
  });

  return (
    <div className="container py-8">
      <article className="card grid gap-6 p-5 md:grid-cols-2 mb-10">
        <div className="relative min-h-96 overflow-hidden rounded-lg bg-gray-100">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          {product.category && (
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#d95f2a]">{product.category.name}</p>
          )}
          <h1 className="mt-2 text-4xl font-black tracking-tight">{product.name}</h1>
          <p className="mt-3 text-lg text-gray-700">{product.description}</p>
          <p className="mt-6 text-4xl font-black">{formatCurrency(product.price)}</p>
          <div className="mt-2 flex items-center gap-3">
            <span className={`text-sm font-semibold uppercase tracking-[0.12em] ${
              product.stock > 10 ? "text-green-700" : product.stock > 0 ? "text-amber-700" : "text-red-700"
            }`}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>
          <div className="mt-6 flex gap-3">
            <AddToCartButton productId={product.id} />
            <WishlistButton productId={product.id} name={product.name} price={product.price} image={product.imageUrl} />
          </div>
        </div>
      </article>
      
      {recommended.length > 0 && (
        <section>
          <h2 className="text-2xl font-black tracking-tight mb-6">Related Products</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.map((prod) => (
              <Link key={prod.id} href={`/products/${prod.slug}`}>
                <article className="card overflow-hidden cursor-pointer hover:shadow-lg transition">
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <Image
                      src={prod.imageUrl}
                      alt={prod.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold line-clamp-2">{prod.name}</h3>
                    <p className="mt-1 font-semibold text-[#d95f2a]">{formatCurrency(prod.price)}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
