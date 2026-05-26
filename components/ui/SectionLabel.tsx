import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  justify?: "start" | "center";
}

export function SectionLabel({ children, className, justify = "start" }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex flex-row items-center gap-2 text-[0.78rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-accent-primary)] mb-4",
        justify === "center" && "justify-center w-full",
        className
      )}
    >
      <span className="block w-5 h-0.5 rounded-[1px] bg-grad-primary flex-shrink-0" />
      {children}
    </div>
  );
}
