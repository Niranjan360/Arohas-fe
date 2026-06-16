import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outlined" | "text";
type ButtonElement = "button" | "link";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

interface ButtonProps extends BaseProps {
  as?: "button";
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

interface LinkButtonProps extends BaseProps {
  as: "link";
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-rich-dark hover:bg-gold-dark border border-transparent",
  outlined:
    "bg-transparent border-[1.5px] border-gold text-gold hover:bg-gold hover:text-rich-dark",
  text: "bg-transparent text-gold hover:underline underline-offset-4 border-none",
};

export default function Button(props: ButtonProps | LinkButtonProps) {
  const { variant = "primary", className, children } = props;
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ease-in-out rounded-[6px] disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    className
  );

  if ("as" in props && props.as === "link") {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick, disabled, "aria-label": ariaLabel } = props;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
