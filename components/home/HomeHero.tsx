"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import Image from "next/image";

export function HomeHero() {
  return (
    <section className="relative pt-[85px] pb-[40px] overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(79,110,247,0.18)_0%,transparent_70%),radial-gradient(ellipse_50%_50%_at_20%_80%,rgba(139,92,246,0.12)_0%,transparent_60%)]" />
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)] w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-[60px]">
          
          {/* Hero Content text */}
          <div>
            <FadeIn delay={100}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(79,110,247,0.3)] bg-[rgba(79,110,247,0.08)] text-[0.8rem] text-[var(--color-accent-primary)] font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-primary)] animate-pulse-custom" />
                Now accepting new projects
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <h1 className="mb-6">
                Building Scalable Digital Solutions<br />
                <span className="text-grad-primary">Web Development & Mobile Apps</span>
              </h1>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="mb-9 text-[1.08rem] text-[var(--color-text-muted)]">
                Vaurdin specializes in custom web development, mobile app development, and digital product design. We build high-performance websites, iOS/Android apps, and UI/UX solutions that help your business scale and succeed. From concept to launch and beyond — our expert team is with you every step of the journey.
              </p>
            </FadeIn>

            <FadeIn delay={400} className="flex gap-3.5 flex-wrap">
              <Link href="/contact">
                <Button variant="primary">Get Started &rarr;</Button>
              </Link>
              <Link href="/services">
                <Button variant="ghost">View Services</Button>
              </Link>
            </FadeIn>

            <FadeIn delay={500} className="flex gap-8 mt-14">
              <div>
                <div className="font-head text-[2rem] font-extrabold text-grad-primary">50+</div>
                <div className="text-[0.82rem] text-[var(--color-text-muted)] mt-0.5">Projects Delivered</div>
              </div>
              <div>
                <div className="font-head text-[2rem] font-extrabold text-grad-primary">99%</div>
                <div className="text-[0.82rem] text-[var(--color-text-muted)] mt-0.5">Client Satisfaction</div>
              </div>
              <div>
                <div className="font-head text-[2rem] font-extrabold text-grad-primary">3 yrs</div>
                <div className="text-[0.82rem] text-[var(--color-text-muted)] mt-0.5">Experience</div>
              </div>
            </FadeIn>
          </div>

          {/* Hero Visual Card */}
          <FadeIn delay={350} className="hidden md:block relative h-[420px] rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-default)]">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
              alt="Web developers and designers working on custom web development and mobile app projects at Vaurdin digital agency"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-grad-primary opacity-10 mix-blend-overlay" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
