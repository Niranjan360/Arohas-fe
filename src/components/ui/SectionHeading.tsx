interface SectionHeadingProps {
  title: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function SectionHeading({
  title,
  className = "",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}>
      <span
        className="hidden h-px flex-1 max-w-[80px] bg-[rgba(180,140,60,0.35)] sm:block sm:max-w-[120px]"
        aria-hidden="true"
      />
      <Tag className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm">
        {title}
      </Tag>
      <span
        className="hidden h-px flex-1 max-w-[80px] bg-[rgba(180,140,60,0.35)] sm:block sm:max-w-[120px]"
        aria-hidden="true"
      />
    </div>
  );
}
