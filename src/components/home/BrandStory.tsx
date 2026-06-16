import { Leaf } from "lucide-react";
import GoldDivider from "@/components/ui/GoldDivider";

export default function BrandStory() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[700px] px-4 text-center sm:px-6">
        <GoldDivider withDiamond className="mb-8 sm:mb-10" />

        <blockquote className="font-serif text-2xl italic leading-snug text-rich-dark sm:text-3xl lg:text-4xl">
          Crafted with care, Shared with Love
        </blockquote>

        <p className="mt-6 text-base leading-relaxed text-medium-text sm:mt-8 sm:text-lg">
          Your support, encouragement and referrals mean a lot to us as we take
          this first step. Thank you for being part of our journey.
        </p>

        <Leaf
          className="mx-auto mt-8 h-6 w-6 text-gold opacity-70"
          strokeWidth={1.25}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
