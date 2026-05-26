"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-body text-[0.95rem] font-semibold transition-all duration-250 cursor-pointer",
          variant === "primary" &&
            "bg-grad-primary text-white shadow-[0_4px_20px_rgba(79,110,247,0.35)] hover:-translate-y-[2px] hover:shadow-[0_8px_28px_rgba(79,110,247,0.45)]",
          variant === "ghost" &&
            "border border-[var(--color-border)] text-[var(--color-text-primary)] bg-[var(--color-surface-default)] hover:border-[var(--color-accent-primary)] hover:bg-[var(--color-surface-hover)]",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
