import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import { type VariantProps, tv } from "tailwind-variants";

const badge = tv({
  base: "inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-widest",
  variants: {
    variant: {
      critical: "text-accent-red",
      warning: "text-accent-amber",
      good: "text-accent-green",
    },
  },
  defaultVariants: {
    variant: "good",
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badge> {}

export function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badge({ variant, className }))} {...props}>
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          variant === "critical" && "bg-accent-red",
          variant === "warning" && "bg-accent-amber",
          variant === "good" && "bg-accent-green",
        )}
      />
      {children}
    </div>
  );
}
