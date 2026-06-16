import Image from "next/image";
import Button from "@/components/ui/Button";
import FeatureStrip from "./FeatureStrip";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-beige-light to-beige">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12">
          <div className="order-2 flex flex-col gap-5 text-center lg:order-1 lg:w-[58%] lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              Aroha Premium Cashews
            </p>
            <h1 className="font-display text-[2rem] leading-tight text-rich-dark sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Goodness You Can Trust
            </h1>
            <p className="mx-auto max-w-md text-base text-medium-text lg:mx-0">
              Premium quality cashews, crafted with care and packed with
              nutrients.
            </p>
            <div className="flex justify-center lg:justify-start">
              <Button as="link" href="/shop" className="min-w-[180px] px-8">
                Shop Now
              </Button>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:w-[42%]">
            <div className="relative w-full max-w-[420px]">
              <div
                className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[rgba(201,168,76,0.12)] blur-2xl sm:h-32 sm:w-32"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-[rgba(212,197,169,0.35)] blur-2xl sm:h-36 sm:w-36"
                aria-hidden="true"
              />
              <Image
                src="/products/bowl.png"
                alt="Premium bowl of cashews"
                width={840}
                height={840}
                priority
                className="relative w-full object-contain drop-shadow-[0_16px_40px_rgba(180,140,60,0.22)]"
                sizes="(max-width: 768px) 90vw, 420px"
              />
            </div>
          </div>
        </div>
      </div>

      <FeatureStrip />
    </section>
  );
}
