"use client";

import { FormEvent, useState } from "react";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
};

type Props = {
  initialProducts: Product[];
};

export function AdminProductManager({ initialProducts }: Props) {
  const [products, setProducts] = useState(initialProducts);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);

    const form = new FormData(event.currentTarget);

    const payload = {
      name: String(form.get("name") ?? ""),
      slug: String(form.get("slug") ?? ""),
      description: String(form.get("description") ?? ""),
      imageUrl: String(form.get("imageUrl") ?? ""),
      price: Number(form.get("price") ?? 0),
      stock: Number(form.get("stock") ?? 0),
    };

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const created = (await res.json()) as Product;
      setProducts((prev) => [created, ...prev]);
      event.currentTarget.reset();
    }

    setBusy(false);
  }

  return (
    <div className="space-y-4">
      <form className="card grid gap-3 p-4" onSubmit={onSubmit}>
        <h2 className="text-xl font-bold">Add Product</h2>
        <input className="rounded-lg border border-[#e9ddc9] bg-white p-2" name="name" placeholder="Name" required />
        <input className="rounded-lg border border-[#e9ddc9] bg-white p-2" name="slug" placeholder="Slug" required />
        <textarea className="rounded-lg border border-[#e9ddc9] bg-white p-2" name="description" placeholder="Description" required />
        <input
          className="rounded-lg border border-[#e9ddc9] bg-white p-2"
          name="imageUrl"
          placeholder="Image URL"
          required
        />
        <div className="grid grid-cols-2 gap-3">
          <input className="rounded-lg border border-[#e9ddc9] bg-white p-2" name="price" type="number" placeholder="Price in cents" required />
          <input className="rounded-lg border border-[#e9ddc9] bg-white p-2" name="stock" type="number" placeholder="Stock" required />
        </div>
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Saving..." : "Create product"}
        </button>
      </form>

      <section className="card p-4">
        <h2 className="mb-3 text-xl font-bold">Current Products</h2>
        <ul className="space-y-2 text-sm">
          {products.map((product) => (
            <li key={product.id} className="flex flex-wrap items-center justify-between rounded-lg border border-[#e9ddc9] bg-white p-2">
              <span>
                {product.name} ({product.slug})
              </span>
              <span>
                ${product.price / 100} | stock {product.stock}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
