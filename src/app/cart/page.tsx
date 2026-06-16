"use client";

import { ShoppingBag } from "lucide-react";
import CartItem from "@/components/cart/CartItem";
import OrderSummary from "@/components/cart/OrderSummary";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items } = useCart();

  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-display text-3xl text-rich-dark sm:mb-10 sm:text-4xl">
          Your Cart
        </h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center sm:py-24">
            <ShoppingBag
              className="mb-4 h-12 w-12 text-gold opacity-60"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <p className="font-display text-xl text-rich-dark sm:text-2xl">
              Your cart is empty
            </p>
            <p className="mt-2 text-sm text-subtle-text">
              Discover our premium cashew collection.
            </p>
            <Button as="link" href="/shop" className="mt-6">
              Shop Now
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            <div className="lg:w-[65%]">
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>
            <div className="lg:w-[35%] lg:sticky lg:top-24">
              <OrderSummary />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
