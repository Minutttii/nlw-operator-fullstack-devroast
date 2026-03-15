import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";
import { type VariantProps, tv } from "tailwind-variants";

const button = tv({
  base: "inline-flex items-center justify-center font-mono transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-none tracking-tight leading-none uppercase",
  variants: {
    variant: {
      primary: "bg-green-primary text-bg-page enabled:hover:opacity-90",
      secondary:
        "bg-bg-input border border-border-primary text-text-primary enabled:hover:bg-bg-elevated",
      ghost:
        "bg-transparent border border-transparent enabled:hover:border-border-primary text-text-primary enabled:hover:bg-bg-input",
      danger: "bg-accent-red text-bg-page enabled:hover:opacity-90",
    },
    size: {
      sm: "h-8 px-4 text-[11px]",
      md: "h-10 px-6 text-[13px] font-medium",
      lg: "h-12 px-8 text-[15px] font-bold",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {}

export function Button({
  className,
  variant,
  size,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(button({ variant, size, className }))} {...props}>
      <span className="opacity-60 mr-2 text-[10px]">$</span>
      {children}
    </button>
  );
}
