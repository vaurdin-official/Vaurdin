"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";

export function AboutStrip() {
  return (
    <div className="bg-[var(--color-bg-alt)] border-y border-[var(--color-border)] py-[60px]">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center">
          <FadeIn>
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="mb-4">
              Expert Web Development & Mobile App <span className="text-grad-primary">Agency</span>
            </h2>
            <div className="w-[60px] h-[3px] bg-grad-primary rounded-sm my-[18px]" />
            <p className="text-[1.02rem] text-[var(--color-text-muted)]">
              Vaurdin is a full-service digital agency and software development studio founded by senior engineers and designers. We specialize in custom web development, mobile app development for iOS and Android, UI/UX design, and digital transformation. We believe great technology should be accessible to every business. We combine technical excellence with creative vision to deliver scalable products that make a real impact on your business growth.
            </p>
            <Link href="/about" className="inline-block mt-7">
              <Button variant="ghost">Learn About Us &rarr;</Button>
            </Link>
          </FadeIn>

          <FadeIn className="hidden md:block relative h-[320px] rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-default)]">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
              alt="Vaurdin team of web developers, mobile app developers, and UI/UX designers collaborating on digital solutions"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-grad-primary opacity-10 mix-blend-overlay" />
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
