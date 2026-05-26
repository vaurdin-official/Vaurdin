"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";

export function CallToAction() {
  return (
    <section className="bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] text-center py-[100px]">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        <FadeIn>
          <SectionLabel justify="center">Ready to Start?</SectionLabel>
          <h2 className="mb-4">
            Let&apos;s Build Something <span className="text-grad-primary">Remarkable</span>
          </h2>
          <p className="max-w-[520px] mx-auto mb-9 text-[1.05rem] text-[var(--color-text-muted)]">
            Tell us about your project. We&apos;ll get back to you within 24 hours with a plan tailored to your goals.
          </p>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <Link href="/contact">
              <Button variant="primary">Start Your Project &rarr;</Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="ghost">See Our Work</Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
