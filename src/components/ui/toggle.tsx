"use client";

import { cn } from "@/lib/utils";
import { Switch } from "@base-ui/react";
import * as React from "react";

const ToggleWrapper = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: Base UI handles aria-roles for the Switch button
  <label
    ref={ref}
    className={cn("flex items-center gap-3 cursor-pointer", className)}
    {...props}
  />
));
ToggleWrapper.displayName = "ToggleWrapper";

const ToggleRoot = React.forwardRef<
  React.ElementRef<typeof Switch.Root>,
  React.ComponentPropsWithoutRef<typeof Switch.Root>
>(({ className, ...props }, ref) => (
  <Switch.Root
    ref={ref}
    className={cn(
      "relative flex h-[22px] w-[40px] items-center rounded-full bg-border-primary p-[3px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[checked]:bg-accent-green",
      className,
    )}
    {...props}
  >
    <Switch.Thumb className="h-4 w-4 rounded-full bg-[#6B7280] shadow-sm transition-transform data-[checked]:bg-[#0A0A0A] data-[checked]:translate-x-[18px]" />
  </Switch.Root>
));
ToggleRoot.displayName = "ToggleRoot";

const ToggleLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "font-mono text-[12px] text-text-secondary select-none",
      className,
    )}
    {...props}
  />
));
ToggleLabel.displayName = "ToggleLabel";

export { ToggleRoot, ToggleLabel, ToggleWrapper };
