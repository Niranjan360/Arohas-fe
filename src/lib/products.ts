export type ProductCategory = "all" | "whole" | "pieces" | "gift";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
}

export const products: Product[] = [
  {
    id: "whole-cashews",
    name: "Whole Cashews",
    description: "Rich, creamy and perfect for every bite.",
    price: 599,
    category: "whole",
    image: "/products/bowl.png",
  },
  {
    id: "kalmi-cashews",
    name: "Kalmi Cashews",
    description: "Premium quality with natural goodness.",
    price: 749,
    category: "whole",
    image: "/products/bowl.png",
  },
  {
    id: "cashew-pieces",
    name: "Cashew Pieces",
    description: "Ideal for cooking, baking and snacking.",
    price: 449,
    category: "pieces",
    image: "/products/bowl.png",
  },
  {
    id: "gift-pack-classic",
    name: "Classic Gift Pack",
    description: "Elegantly packed for thoughtful gifting.",
    price: 999,
    category: "gift",
    image: "/products/bowl.png",
  },
  {
    id: "gift-pack-premium",
    name: "Premium Gift Pack",
    description: "Luxury assortment for special occasions.",
    price: 1499,
    category: "gift",
    image: "/products/bowl.png",
  },
  {
    id: "roasted-pieces",
    name: "Roasted Pieces",
    description: "Lightly roasted for a warm, nutty crunch.",
    price: 499,
    category: "pieces",
    image: "/products/bowl.png",
  },
];

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
