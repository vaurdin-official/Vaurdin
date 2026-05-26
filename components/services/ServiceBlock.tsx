"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceBlockProps {
  icon: React.ReactNode;
  iconLarge: React.ReactNode;
  title: string;
  titleHighlight: string;
  desc: string;
  features: string[];
  priceHint: string;
  reverse?: boolean;
}

export function ServiceBlock({
  icon,
  iconLarge,
  title,
  titleHighlight,
  desc,
  features,
  priceHint,
  reverse = false,
}: ServiceBlockProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center py-20 border-b border-[var(--color-border)] last:border-b-0"
      )}
    >
      <FadeIn className={cn(reverse && "md:order-last")} delay={100}>
        <div className="w-[80px] h-[80px] rounded-[20px] bg-grad-soft border border-[rgba(79,110,247,0.25)] flex items-center justify-center text-[var(--color-text-primary)] mb-7">
          {icon}
        </div>
        <h2 className="text-[1.9rem] mb-4">
          {title} <span className="text-grad-primary">{titleHighlight}</span>
        </h2>
        <p className="text-[var(--color-text-muted)]">{desc}</p>
        <ul className="list-none my-5 flex flex-col gap-2.5">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2.5 text-[0.92rem] text-[var(--color-text-muted)]">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[rgba(79,110,247,0.15)] text-[var(--color-accent-primary)] flex items-center justify-center text-[0.7rem] font-bold">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="inline-flex items-center gap-2 px-[18px] py-2.5 rounded-[10px] bg-grad-soft border border-[rgba(79,110,247,0.2)] text-[0.88rem] font-semibold text-[var(--color-accent-primary)]">
          💡 {priceHint}
        </div>
      </FadeIn>

      <FadeIn delay={200} className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-[var(--radius-lg)] h-[200px] md:h-[340px] flex items-center justify-center relative overflow-hidden text-[5rem]">
        <div className="absolute inset-0 bg-grad-soft" />
        <div className="relative z-10 text-[var(--color-accent-primary)] mix-blend-screen opacity-50">
          {iconLarge}
        </div>
      </FadeIn>
    </div>
  );
}
