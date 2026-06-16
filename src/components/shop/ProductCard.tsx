"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

export default function ProductCard({
  product,
  showAddToCart = false,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-[12px] border border-[rgba(201,168,76,0.25)] bg-cream shadow-[var(--shadow-gold)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[var(--shadow-gold-lg)]">
      <div className="relative aspect-square overflow-hidden bg-beige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex-1 text-center">
          <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-rich-dark">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-subtle-text">
            {product.description}
          </p>
          <p className="mt-2 font-display text-lg text-gold">
            {formatPrice(product.price)}
          </p>
        </div>

        {showAddToCart ? (
          <Button
            variant="outlined"
            className="w-full"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </Button>
        ) : (
          <Button as="link" href="/shop" variant="outlined" className="w-full">
            Shop Now
          </Button>
        )}
      </div>
    </article>
  );
}
