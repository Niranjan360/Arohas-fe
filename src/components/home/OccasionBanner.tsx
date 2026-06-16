import { Gift, PartyPopper, UtensilsCrossed } from "lucide-react";

const occasions = [
  { icon: UtensilsCrossed, label: "Everyday Snacks" },
  { icon: Gift, label: "Gifting" },
  { icon: PartyPopper, label: "Celebrations" },
];

export default function OccasionBanner() {
  return (
    <section className="bg-warm-dark py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl text-footer-text sm:text-3xl lg:text-4xl">
          Perfect for Every Occasion
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 sm:grid-cols-3 sm:gap-6">
          {occasions.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-3 sm:gap-4"
            >
              <item.icon
                className="h-8 w-8 text-footer-text/90 sm:h-9 sm:w-9"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <p className="text-sm font-medium uppercase tracking-[0.1em] text-footer-text/80 sm:text-base">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
