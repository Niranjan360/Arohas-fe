import ContactBar from "@/components/layout/ContactBar";
import BrandStory from "@/components/home/BrandStory";
import Hero from "@/components/home/Hero";
import OccasionBanner from "@/components/home/OccasionBanner";
import ProductGrid from "@/components/home/ProductGrid";
import WhyAroha from "@/components/home/WhyAroha";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyAroha />
      <ProductGrid />
      <OccasionBanner />
      <BrandStory />
      <ContactBar />
    </>
  );
}
