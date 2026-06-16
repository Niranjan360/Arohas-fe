import { Factory, HeartHandshake, Sprout } from "lucide-react";
import Button from "@/components/ui/Button";
import GoldDivider from "@/components/ui/GoldDivider";

const cards = [
  {
    icon: Sprout,
    title: "Carefully Sourced",
    description: "From the best farms for best quality",
  },
  {
    icon: Factory,
    title: "Hygienically Processed",
    description: "Clean, safe & packed with care",
  },
  {
    icon: HeartHandshake,
    title: "Packed with Love",
    description: "Bringing happiness to your home",
  },
];

export default function WhyAroha() {
  return (
    <section id="benefits" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
          <div id="about" className="flex flex-col gap-5 lg:w-[38%] lg:pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              Why Arohas?
            </p>
            <GoldDivider className="max-w-[80px]" />
            <p className="font-serif text-xl leading-relaxed text-medium-text sm:text-2xl">
              We bring you the finest cashews sourced from trusted farms and
              crafted to perfection.
            </p>
            <div>
              <Button as="link" href="/contact" variant="outlined">
                Learn More
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:w-[62%]">
            {cards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col items-center rounded-[12px] border border-[rgba(201,168,76,0.25)] bg-cream px-4 py-8 text-center shadow-[var(--shadow-gold)] transition-all duration-300 hover:border-gold hover:shadow-[var(--shadow-gold-lg)] sm:px-5"
              >
                <card.icon
                  className="mb-4 h-8 w-8 text-gold"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <h3 className="mb-2 text-sm font-bold uppercase tracking-[0.08em] text-rich-dark">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-subtle-text">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
