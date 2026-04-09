"use client";

import { useState } from "react";

type FilterOptions = {
  categories: string[];
  minPrice: number;
  maxPrice: number;
  sort: "newest" | "price-low" | "price-high" | "popular";
};

type Props = {
  categories: Array<{ id: string; slug: string; name: string }>;
  onFilterChange?: (filters: FilterOptions) => void;
};

export function ProductFilters({ categories, onFilterChange }: Props) {
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    minPrice: 0,
    maxPrice: 20000,
    sort: "newest",
  });

  function handleCategoryChange(categorySlug: string, checked: boolean) {
    const newCategories = checked
      ? [...filters.categories, categorySlug]
      : filters.categories.filter((c) => c !== categorySlug);

    const updated = { ...filters, categories: newCategories };
    setFilters(updated);
    if (onFilterChange) onFilterChange(updated);
  }

  function handlePriceChange(type: "min" | "max", value: number) {
    const updated = {
      ...filters,
      [type === "min" ? "minPrice" : "maxPrice"]: value,
    };
    setFilters(updated);
    if (onFilterChange) onFilterChange(updated);
  }

  function handleSortChange(sort: FilterOptions["sort"]) {
    const updated = { ...filters, sort };
    setFilters(updated);
    if (onFilterChange) onFilterChange(updated);
  }

  return (
    <aside className="card h-fit space-y-5 p-4">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.12em]">Categories</h3>
        <fieldset className="mt-3 space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.slug)}
                onChange={(e) => handleCategoryChange(cat.slug, e.target.checked)}
                className="rounded border-[#d9cbb2]"
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.12em]">Price Range</h3>
        <div className="mt-3 space-y-2">
          <div>
            <label className="block text-xs text-gray-600">Min: ${(filters.minPrice / 100).toFixed(2)}</label>
            <input
              type="range"
              min={0}
              max={20000}
              step={100}
              value={filters.minPrice}
              onChange={(e) => handlePriceChange("min", Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600">Max: ${(filters.maxPrice / 100).toFixed(2)}</label>
            <input
              type="range"
              min={0}
              max={20000}
              step={100}
              value={filters.maxPrice}
              onChange={(e) => handlePriceChange("max", Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.12em]">Sort</h3>
        <select
          className="mt-3 w-full border border-[#d9cbb2] bg-white p-2 text-sm rounded"
          value={filters.sort}
          onChange={(e) => handleSortChange(e.target.value as FilterOptions["sort"])}
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>
    </aside>
  );
}
