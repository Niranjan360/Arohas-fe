import { Award, Heart, Leaf } from "lucide-react";

const features = [
  {
    icon: Award,
    label: "Premium Quality",
    sublabel: "Finest grade cashews",
  },
  {
    icon: Leaf,
    label: "100% Natural",
    sublabel: "No artificial additives",
  },
  {
    icon: Heart,
    label: "Healthy & Delicious",
    sublabel: "Nutrient-rich snacking",
  },
];

export default function FeatureStrip() {
  return (
    <div className="border-y border-[rgba(201,168,76,0.15)] bg-beige-strip">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4">
          {features.map((feature, index) => (
            <div
              key={feature.label}
              className={`flex flex-col items-center gap-2 text-center ${
                index > 0
                  ? "sm:border-l sm:border-[rgba(201,168,76,0.25)]"
                  : ""
              }`}
            >
              <feature.icon
                className="h-6 w-6 text-gold"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-rich-dark">
                {feature.label}
              </p>
              <p className="text-xs text-subtle-text">{feature.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
