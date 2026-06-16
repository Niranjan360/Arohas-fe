"use client";

import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";

const SHIPPING = 99;

export default function OrderSummary() {
  const { subtotal } = useCart();
  const shipping = subtotal > 0 ? SHIPPING : 0;
  const total = subtotal + shipping;

  return (
    <aside className="rounded-[12px] border border-[rgba(201,168,76,0.25)] bg-cream p-5 shadow-[var(--shadow-gold)] sm:p-6">
      <div className="mb-5 h-[3px] w-full rounded-full bg-gold" />
      <h2 className="font-display text-xl text-rich-dark sm:text-2xl">
        Order Summary
      </h2>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between text-medium-text">
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-medium-text">
          <dt>Shipping</dt>
          <dd>{subtotal > 0 ? formatPrice(shipping) : formatPrice(0)}</dd>
        </div>
        <div className="flex justify-between border-t border-beige-dark/50 pt-3">
          <dt className="font-display text-lg text-rich-dark">Total</dt>
          <dd className="font-display text-xl text-gold sm:text-2xl">
            {formatPrice(total)}
          </dd>
        </div>
      </dl>

      <Button
        className="mt-6 w-full"
        disabled={subtotal === 0}
        aria-label="Proceed to checkout"
      >
        Proceed to Checkout
      </Button>

      <div className="mt-4 text-center">
        <Button as="link" href="/shop" variant="text" className="text-sm">
          Continue Shopping
        </Button>
      </div>
    </aside>
  );
}
