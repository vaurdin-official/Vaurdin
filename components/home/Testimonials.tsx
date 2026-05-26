"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";

export function Testimonials() {
  const testimonials = [
    {
      text: "Vaurdin transformed our outdated website into a high-converting platform. The team's attention to detail and technical expertise is unmatched.",
      author: "Sarah Mitchell",
      role: "CEO, NovaTech Solutions",
      initial: "S",
      color: "linear-gradient(135deg,#4f6ef7,#8b5cf6)",
    },
    {
      text: "They delivered our mobile app 2 weeks ahead of schedule. The code quality was excellent and the design was exactly what our users needed.",
      author: "James Okonkwo",
      role: "Founder, HealthBridge",
      initial: "J",
      color: "linear-gradient(135deg,#ec4899,#8b5cf6)",
    },
    {
      text: "The SEO and performance work Vaurdin did boosted our organic traffic by 340% in just 3 months. Incredible ROI on our investment.",
      author: "Aisha Patel",
      role: "Marketing Director, GrowFast",
      initial: "A",
      color: "linear-gradient(135deg,#10b981,#4f6ef7)",
    },
  ];

  return (
    <section className="bg-[var(--color-bg-alt)] py-24">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="text-center mb-12">
          <SectionLabel justify="center">What Clients Say</SectionLabel>
          <h2>
            Trusted by <span className="text-grad-primary">Businesses Worldwide</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {testimonials.map((testi, i) => (
            <FadeIn key={testi.author} delay={i * 100}>
              <div className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-7 transition-all duration-250 hover:border-[rgba(79,110,247,0.35)] hover:-translate-y-1 h-full flex flex-col justify-between">
                <div>
                  <div className="text-[#f59e0b] text-[0.95rem] mb-3.5">★★★★★</div>
                  <p className="text-[0.92rem] leading-[1.7] italic text-[var(--color-text-muted)]">
                    &quot;{testi.text}&quot;
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-5">
                  <div
                    className="w-[42px] h-[42px] rounded-full flex items-center justify-center text-[1.1rem] font-bold text-white font-head"
                    style={{ background: testi.color }}
                  >
                    {testi.initial}
                  </div>
                  <div>
                    <strong className="block text-[0.92rem]">{testi.author}</strong>
                    <span className="text-[0.78rem] text-[var(--color-text-muted)]">
                      {testi.role}
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
