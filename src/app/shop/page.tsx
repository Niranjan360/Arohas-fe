"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import FilterBar from "@/components/shop/FilterBar";
import GoldDivider from "@/components/ui/GoldDivider";
import { products, type ProductCategory } from "@/lib/products";

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("all");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    return products.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <header className="mb-8 text-center sm:mb-12">
          <h1 className="font-display text-3xl text-rich-dark sm:text-4xl lg:text-5xl">
            Our Products
          </h1>
          <GoldDivider className="mx-auto mt-5 max-w-[120px]" />
        </header>

        <FilterBar active={activeFilter} onChange={setActiveFilter} />

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showAddToCart
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="mt-12 text-center text-subtle-text">
            No products found in this category.
          </p>
        )}
      </div>
    </div>
  );
}
