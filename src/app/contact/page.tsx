import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import GoldDivider from "@/components/ui/GoldDivider";

export default function ContactPage() {
  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center sm:mb-14">
          <h1 className="font-display text-3xl text-rich-dark sm:text-4xl lg:text-5xl">
            Contact Us
          </h1>
          <GoldDivider className="mx-auto mt-5 max-w-[120px]" />
        </header>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          <div className="lg:w-[55%]">
            <ContactForm />
          </div>
          <div className="lg:w-[45%]">
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  );
}
