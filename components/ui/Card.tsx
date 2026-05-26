import { cn } from "@/lib/utils";

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-[calc(var(--color-surface-default))] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-8 transition-all duration-250",
        "hover:border-[rgba(79,110,247,0.4)] hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(79,110,247,0.25)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
