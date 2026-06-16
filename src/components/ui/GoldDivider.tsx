interface GoldDividerProps {
  className?: string;
  withDiamond?: boolean;
}

export default function GoldDivider({
  className = "",
  withDiamond = false,
}: GoldDividerProps) {
  if (withDiamond) {
    return (
      <div
        className={`flex items-center justify-center gap-3 ${className}`}
        aria-hidden="true"
      >
        <span className="h-px flex-1 max-w-[120px] bg-[rgba(180,140,60,0.3)]" />
        <span className="h-2 w-2 rotate-45 border border-gold bg-beige-light" />
        <span className="h-px flex-1 max-w-[120px] bg-[rgba(180,140,60,0.3)]" />
      </div>
    );
  }

  return (
    <div
      className={`h-px w-full bg-[rgba(180,140,60,0.3)] ${className}`}
      aria-hidden="true"
    />
  );
}
