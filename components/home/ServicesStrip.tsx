"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { IconWrap } from "@/components/ui/IconWrap";
import { FadeIn } from "@/components/ui/FadeIn";
import { Globe, Smartphone, Palette, Cloud, Search, Wrench } from "lucide-react";

export function ServicesStrip() {
  const services = [
    {
      icon: Globe,
      title: "Website Development",
      desc: "Custom, blazing-fast websites built with modern frameworks. SEO-optimised and fully responsive.",
      tags: ["React", "Next.js", "CMS"],
    },
    {
      icon: Smartphone,
      title: "App Development",
      desc: "Native and cross-platform mobile apps for iOS & Android that delight users and drive engagement.",
      tags: ["Flutter", "React Native", "Swift"],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      desc: "User-first design that converts. Wireframes, prototypes, and polished interfaces that feel intuitive.",
      tags: ["Figma", "Prototyping"],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      desc: "Scalable infrastructure, CI/CD pipelines, and cloud solutions that keep your product running smoothly.",
      tags: ["AWS", "Docker", "Kubernetes"],
    },
    {
      icon: Search,
      title: "SEO & Analytics",
      desc: "Data-driven strategies to rank higher, attract qualified traffic, and turn visitors into customers.",
      tags: ["SEO", "GA4", "Hotjar"],
    },
    {
      icon: Wrench,
      title: "Maintenance & Support",
      desc: "Ongoing technical support, updates, and performance monitoring to keep your platform healthy.",
      tags: ["24/7", "SLA", "Monitoring"],
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="text-center mb-12">
          <SectionLabel justify="center">What We Do</SectionLabel>
          <h2>
            Web Development, Mobile Apps & Digital <span className="text-grad-primary">Design Services</span>
          </h2>
          <p className="max-w-[520px] mx-auto mt-4 text-[var(--color-text-muted)]">
            From custom websites to powerful mobile applications — we cover every layer of your digital presence. Our services include web development, app development, UI/UX design, cloud infrastructure, SEO optimization, and ongoing technical support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <FadeIn key={svc.title} delay={i * 100}>
              <Card className="h-full flex flex-col cursor-default">
                <IconWrap icon={svc.icon} />
                <h3 className="mb-2.5 text-[1.2rem]">{svc.title}</h3>
                <p className="text-[var(--color-text-muted)] text-[0.95rem] flex-grow">
                  {svc.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[0.73rem] font-semibold bg-[rgba(79,110,247,0.12)] text-[var(--color-accent-primary)] border border-[rgba(79,110,247,0.2)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="primary">Explore All Services &rarr;</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
