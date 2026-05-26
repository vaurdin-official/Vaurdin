import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface IconWrapProps {
  icon: LucideIcon;
  className?: string;
  size?: number;
}

export function IconWrap({ icon: Icon, className, size = 24 }: IconWrapProps) {
  return (
    <div
      className={cn(
        "w-[52px] h-[52px] rounded-xl bg-grad-soft border border-[rgba(79,110,247,0.25)] flex items-center justify-center mb-5 text-[var(--color-text-primary)]",
        className
      )}
    >
      <Icon size={size} strokeWidth={1.5} />
    </div>
  );
}
