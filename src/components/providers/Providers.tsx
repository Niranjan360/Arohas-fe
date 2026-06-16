"use client";

import { CartProvider } from "@/context/CartContext";
import LeadModal from "@/components/ui/LeadModal";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      {children}
      <LeadModal />
    </CartProvider>
  );
}
