"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import type { CartItem as CartItemType } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <div className="flex flex-col gap-4 border-b border-beige-dark/60 py-5 sm:flex-row sm:items-center sm:gap-6">
      <div className="flex items-center gap-4 sm:flex-1">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[10px] border border-[rgba(201,168,76,0.25)] bg-beige sm:h-24 sm:w-24">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-rich-dark">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-subtle-text">
            {formatPrice(product.price)} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-gold text-gold transition-colors hover:bg-gold hover:text-rich-dark"
            aria-label={`Decrease quantity of ${product.name}`}
          >
            <Minus className="h-4 w-4" />
          </button>
          <span
            className="min-w-[2rem] text-center text-sm font-semibold text-rich-dark"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-gold text-gold transition-colors hover:bg-gold hover:text-rich-dark"
            aria-label={`Increase quantity of ${product.name}`}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <p className="min-w-[5rem] text-right font-display text-lg text-rich-dark">
          {formatPrice(lineTotal)}
        </p>

        <button
          type="button"
          onClick={() => removeFromCart(product.id)}
          className="flex h-10 w-10 items-center justify-center text-subtle-text transition-colors hover:text-gold"
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
